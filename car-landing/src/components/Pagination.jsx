import { useLanguage } from '../i18n/LanguageContext';

export default function Pagination({ page, totalPages, total, perPage, onPageChange }) {
  const { t } = useLanguage();

  const from = total === 0 ? 0 : (page - 1) * perPage + 1;
  const to = Math.min(page * perPage, total);

  return (
    <div className="flex items-center justify-between mt-6 flex-wrap gap-3">
      <p className="text-sm text-gray-500">
        {total === 0
          ? t('pagination.nothing')
          : t('pagination.showing', { from, to, total })}
      </p>

      <div className="flex items-center gap-3 text-sm">
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg disabled:opacity-40 hover:bg-gray-50 transition"
          aria-label={t('pagination.prev')}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <span className="text-gray-700">
          {t('pagination.page', { page, total: totalPages })}
        </span>

        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg disabled:opacity-40 hover:bg-gray-50 transition"
          aria-label={t('pagination.next')}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}