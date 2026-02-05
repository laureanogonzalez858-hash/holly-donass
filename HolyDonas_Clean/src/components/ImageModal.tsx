import React from 'react';
import { X } from 'lucide-react';

interface ImageModalProps {
    imageUrl: string | null;
    onClose: () => void;
}

const ImageModal: React.FC<ImageModalProps> = ({ imageUrl, onClose }) => {
    if (!imageUrl) return null;

    return (
        <div
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 cursor-zoom-out"
            onClick={onClose}
        >
            <button
                className="absolute top-6 right-6 text-white p-2 hover:bg-white/10 rounded-full transition-colors"
                onClick={onClose}
            >
                <X size={32} />
            </button>

            <img
                src={imageUrl}
                alt="Product Preview"
                className="max-h-[90vh] max-w-[90vw] object-contain shadow-2xl animate-in fade-in zoom-in duration-300"
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the image itself
            />
        </div>
    );
};

export default ImageModal;
