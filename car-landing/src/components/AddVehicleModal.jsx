import { useState } from 'react';

const initialState = {
  name: '',
  vin: '',
  days: '',
  status: 'normal',
  image: '',
};

export default function AddVehicleModal({ open, onClose, onAdd }) {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Валидация
  const validate = (data) => {
    const errs = {};
    if (!data.name.trim()) errs.name = 'Введите название машины';
    if (!data.vin.trim()) {
      errs.vin = 'Введите VIN';
    } else if (data.vin.trim().length !== 17) {
      errs.vin = 'VIN должен содержать 17 символов';
    }
    if (!data.days.trim()) errs.days = 'Укажите срок';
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

    onAdd({
      name: form.name.trim(),
      vin: form.vin.trim().toUpperCase(),
      days: form.days.trim(),
      daysLeft: '3 days left',
      status: form.status,
      image: form.image || '/assets/car.jpg',
    });

    setForm(initialState);
    setErrors({});
    setTouched({});
    onClose();
  };

  const handleClose = () => {
    setForm(initialState);
    setErrors({});
    setTouched({});
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Оверлей */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Модалка */}
      <div className="relative bg-white rounded-2xl w-full max-w-lg shadow-xl overflow-hidden">
        {/* Шапка */}
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">Add vehicle</h2>
          <button
            onClick={handleClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100"
            aria-label="Закрыть"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Форма */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Название машины <span className="text-brand-red">*</span>
            </label>
            <input
              value={form.name}
              onChange={(e) => handleChange('name', e.target.value)}
              onBlur={() => handleBlur('name')}
              placeholder="Например, Mercedes-Benz C-Class"
              className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 ${
                errors.name
                  ? 'border-red-400 focus:ring-red-300'
                  : 'border-gray-200 focus:ring-brand-red/30'
              }`}
            />
            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
          </div>

          {/* VIN */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              VIN <span className="text-brand-red">*</span>
            </label>
            <input
              value={form.vin}
              onChange={(e) => handleChange('vin', e.target.value.toUpperCase())}
              onBlur={() => handleBlur('vin')}
              placeholder="17 символов, например WDB 14003221A33300"
              maxLength={21} // учитываем пробелы
              className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 ${
                errors.vin
                  ? 'border-red-400 focus:ring-red-300'
                  : 'border-gray-200 focus:ring-brand-red/30'
              }`}
            />
            {errors.vin && <p className="mt-1 text-xs text-red-500">{errors.vin}</p>}
          </div>

          {/* Срок и статус */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Срок (дни) <span className="text-brand-red">*</span>
              </label>
              <input
                value={form.days}
                onChange={(e) => handleChange('days', e.target.value)}
                onBlur={() => handleBlur('days')}
                placeholder="Например, 30/30"
                className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 ${
                  errors.days
                    ? 'border-red-400 focus:ring-red-300'
                    : 'border-gray-200 focus:ring-brand-red/30'
                }`}
              />
              {errors.days && <p className="mt-1 text-xs text-red-500">{errors.days}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Статус</label>
              <select
                value={form.status}
                onChange={(e) => handleChange('status', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-red/30"
              >
                <option value="normal">Обычный</option>
                <option value="good">Хороший (зелёный)</option>
              </select>
            </div>
          </div>

          {/* Ссылка на картинку */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Ссылка на фото (необязательно)
            </label>
            <input
              value={form.image}
              onChange={(e) => handleChange('image', e.target.value)}
              placeholder="/assets/car.jpg"
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-red/30"
            />
          </div>

          {/* Кнопки */}
          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 px-4 py-2 text-sm font-medium border border-gray-200 rounded-lg hover:bg-gray-50 transition"
            >
              Отмена
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 text-sm font-medium bg-brand-red text-white rounded-lg hover:bg-red-700 transition"
            >
              Добавить
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}