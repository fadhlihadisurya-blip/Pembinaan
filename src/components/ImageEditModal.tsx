import React, { useEffect, useState } from 'react';
import { Camera, Image as ImageIcon, Upload, X } from 'lucide-react';

export type ProfileImageType = 'avatar' | 'cover';

interface ImageEditModalProps {
  isOpen: boolean;
  imageType: ProfileImageType;
  targetName: string;
  currentUrl: string;
  onClose: () => void;
  onSave: (newUrl: string) => void;
}

export const ImageEditModal: React.FC<ImageEditModalProps> = ({
  isOpen,
  imageType,
  targetName,
  currentUrl,
  onClose,
  onSave,
}) => {
  const [urlInput, setUrlInput] = useState(currentUrl);
  const [previewError, setPreviewError] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setUrlInput(currentUrl);
    setPreviewError(false);
  }, [isOpen, currentUrl, imageType]);

  if (!isOpen) return null;

  const isAvatar = imageType === 'avatar';
  const titleLabel = isAvatar ? 'Edit Foto Profil' : 'Edit Foto Latar';

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUrlInput(reader.result);
        setPreviewError(false);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(urlInput.trim());
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[1px] flex items-center justify-center p-3 sm:p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="image-edit-modal-title"
    >
      <div className="bg-white rounded-[3px] border border-[#DDDFE2] shadow-2xl w-full max-w-md overflow-hidden">
        <div className="px-4 py-3 bg-[#3B5998] text-white flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <Camera className="w-4 h-4 shrink-0" />
            <h2
              id="image-edit-modal-title"
              className="font-display font-bold text-sm truncate"
            >
              {titleLabel} · {targetName}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal edit foto"
            className="w-7 h-7 rounded-[2px] bg-[#29487D] hover:bg-[#1D3560] flex items-center justify-center text-white shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {/* Preview Box */}
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[#4B4F56]">Pratinjau</p>
            {isAvatar ? (
              <div className="flex justify-center py-2 bg-[#F6F7F9] border border-[#DDDFE2] rounded-[3px]">
                <div className="w-28 h-28 rounded-[3px] border border-[#CCC] bg-white p-1 overflow-hidden">
                  {urlInput && !previewError ? (
                    <img
                      src={urlInput}
                      alt={targetName}
                      referrerPolicy="no-referrer"
                      onError={() => setPreviewError(true)}
                      className="w-full h-full object-cover rounded-[2px]"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#3B5998] text-white font-display font-bold flex items-center justify-center text-xl">
                      {targetName.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="h-36 rounded-[3px] border border-[#DDDFE2] overflow-hidden bg-gradient-to-br from-[#29487D] via-[#3B5998] to-[#1D2F57] flex items-center justify-center">
                {urlInput && !previewError ? (
                  <img
                    src={urlInput}
                    alt={`Foto latar ${targetName}`}
                    referrerPolicy="no-referrer"
                    onError={() => setPreviewError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-1 text-white/80 text-xs">
                    <ImageIcon className="w-6 h-6" />
                    <span>Latar Biru Klasik</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Upload or Paste URL */}
          <div className="space-y-2.5">
            <div>
              <label className="block text-xs font-semibold text-[#4B4F56] mb-1">
                Unggah dari Perangkat
              </label>
              <label className="w-full h-9 px-3 rounded-[2px] bg-[#E7F3FF] hover:bg-[#D8EBFF] border border-[#BFDBFE] text-[#365899] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors">
                <Upload className="w-3.5 h-3.5" />
                <span>Pilih File Gambar...</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4B4F56] mb-1">
                Atau Tempel Link / URL Foto
              </label>
              <input
                type="text"
                value={urlInput}
                onChange={(e) => {
                  setUrlInput(e.target.value);
                  setPreviewError(false);
                }}
                placeholder="https://..."
                className="w-full h-9 px-3 rounded-[2px] border border-[#CCD0D5] text-xs sm:text-sm text-[#1D2129] focus:border-[#3B5998] focus:outline-none"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="pt-3 border-t border-[#E5E5E5] flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setUrlInput('');
                setPreviewError(false);
              }}
              className="text-xs font-semibold text-[#606770] hover:text-[#DC2626]"
            >
              Kosongkan Foto
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-1.5 rounded-[2px] bg-[#F5F6F7] hover:bg-[#EBEDF0] border border-[#CCD0D5] text-xs font-semibold text-[#4B4F56]"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-[2px] bg-[#4267B2] hover:bg-[#365899] border border-[#29487D] text-white text-xs font-semibold"
              >
                Simpan Foto
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
