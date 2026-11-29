import { useState, useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

const emptyForm = {
  name: '',
  vin: '',
  days: '',
  status: 'normal',
  image: '',
};

export default function AddVehicleModal({ open, onClose, onAdd, onSave, initialData }) {
  const { t } = useLanguage();
  const isEdit = Boolean(initialData);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // При открытии — заполняем форму (edit) или очищаем (add)
  useEffect(() => {
    if (!open) return;
    setForm(initialData ? { ...emptyForm, ...initialData } : emptyForm);
    setErrors({});
    setTouched({});
  }, [open, initialData]);

  const validate = (data) => {
    const errs = {};
    if (!data.name.trim()) errs.name = t('error.nameRequired');
    if (!data.vin.trim()) errs.vin = t('error.vinRequired');
    else if (data.vin.replace(/\s+/g, '').length !== 17) errs.vin = t('error.vinLength');
    if (!data.days.trim()) errs.days = t('error.daysRequired');
    return errs;
  };

  const handleChange = (field, value) => {
    const next = { ...form, [field]: value };
    setForm(next);
    if (touched[field]) {
      const errs = validate(next);
      setErrors((prev) => ({ ...prev, [field]: errs[field] }));
    }
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const errs = validate(form);
    setErrors((prev) => ({ ...prev, [field]: errs[field] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    setTouched({ name: true, vin: true, days: true });
    if (Object.keys(errs).length > 0) return;

    const payload = {
      name: form.name.trim(),
      vin: form.vin.trim().toUpperCase(),
      days: form.days.trim(),
      daysLeftNum: form.daysLeftNum ?? 3,
      status: form.status,
      image: form.image || '/assets/car.jpg',
    };

    if (isEdit) {
      onSave({ ...initialData, ...payload });
    } else {
      onAdd(payload);
    }

    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-white rounded-2xl w-full max-w-lg shadow-xl overflow-hidden max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">
            {isEdit ? t('modal.editTitle') : t('modal.addTitle')}
          </h2>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100" aria-label="Закрыть">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('modal.name')} <span className="text-brand-red">*</span>
            </label>
            <input
              value={form.name}
              onChange={(e) => handleChange('name', e.target.value)}
              onBlur={() => handleBlur('name')}
              placeholder={t('modal.namePlaceholder')}
              className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 ${
                errors.name ? 'border-red-400 focus:ring-red-300' : 'border-gray-200 focus:ring-brand-red/30'
              }`}
            />
            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
          </div>

          {/* vin */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('modal.vin')} <span className="text-brand-red">*</span>
            </label>
            <input
              value={form.vin}
              onChange={(e) => handleChange('vin', e.target.value.toUpperCase())}
              onBlur={() => handleBlur('vin')}
              placeholder={t('modal.vinPlaceholder')}
              maxLength={21}
              className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 ${
                errors.vin ? 'border-red-400 focus:ring-red-300' : 'border-gray-200 focus:ring-brand-red/30'
              }`}
            />
            {errors.vin && <p className="mt-1 text-xs text-red-500">{errors.vin}</p>}
          </div>

          {/* days + status */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('modal.days')} <span className="text-brand-red">*</span>
              </label>
              <input
                value={form.days}
                onChange={(e) => handleChange('days', e.target.value)}
                onBlur={() => handleBlur('days')}
                placeholder={t('modal.daysPlaceholder')}
                className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 ${
                  errors.days ? 'border-red-400 focus:ring-red-300' : 'border-gray-200 focus:ring-brand-red/30'
                }`}
              />
              {errors.days && <p className="mt-1 text-xs text-red-500">{errors.days}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('modal.status')}</label>
              <select
                value={form.status}
                onChange={(e) => handleChange('status', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-red/30"
              >
                <option value="normal">{t('modal.statusNormal')}</option>
                <option value="good">{t('modal.statusGood')}</option>
              </select>
            </div>
          </div>

          {/* image */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t('modal.image')}</label>
            <input
              value={form.image}
              onChange={(e) => handleChange('image', e.target.value)}
              placeholder={t('modal.imagePlaceholder')}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-red/30"
            />
          </div>

          <div className="flex gap-2 pt-2">
            <button type="button" onClick={onClose}
                    className="flex-1 px-4 py-2 text-sm font-medium border border-gray-200 rounded-lg hover:bg-gray-50 transition">
              {t('modal.cancel')}
            </button>
            <button type="submit"
                    className="flex-1 px-4 py-2 text-sm font-medium bg-brand-red text-white rounded-lg hover:bg-red-700 transition">
              {isEdit ? t('modal.save') : t('modal.add')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}