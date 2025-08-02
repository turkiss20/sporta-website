import { useTranslation } from 'next-i18next'
import { XMarkIcon } from '@heroicons/react/24/outline'

const FreeTrialModal = ({ onClose }: { onClose: () => void }) => {
  const { t } = useTranslation('common')

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="fixed inset-0 bg-black opacity-50" onClick={onClose}></div>
        <div className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg">
          <div className="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
            <div className="sm:flex sm:items-start">
              <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left">
                <h3 className="text-lg font-medium leading-6 text-gray-900">
                  {t('freeTrial.title')}
                </h3>
                <div className="mt-2">
                  <p className="text-sm text-gray-500">
                    {t('freeTrial.message')}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
            <button
              type="button"
              className="inline-flex w-full justify-center rounded-md bg-[#FF6600] px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#e55a00] sm:ml-3 sm:w-auto"
              onClick={onClose}
            >
              {t('freeTrial.claimNow')}
            </button>
            <button
              type="button"
              className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto"
              onClick={onClose}
            >
              {t('freeTrial.noThanks')}
            </button>
          </div>
          <button
            type="button"
            className="absolute right-4 top-4 text-gray-400 hover:text-gray-500"
            onClick={onClose}
          >
            <span className="sr-only">Close</span>
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default FreeTrialModal