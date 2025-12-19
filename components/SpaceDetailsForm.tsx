'use client';

import {
  useState,
  useCallback,
  useEffect,
  useRef,
  type FormEvent,
} from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sheet } from 'react-modal-sheet';
import { X, Sparkles, Home, Sofa, Heart, TreePine, ChefHat, Bed, Briefcase } from 'lucide-react';

/**
 * Space details data structure
 */
export interface SpaceDetails {
  title: string;
  description?: string;
  author_name?: string;
  category?: string;
}

interface SpaceDetailsFormProps {
  isOpen: boolean;
  initialData?: SpaceDetails;
  onSave: (data: SpaceDetails) => void;
  onClose: () => void;
}

const CATEGORIES = [
  { value: 'home_decor', label: 'Home Decor', icon: Home },
  { value: 'furniture', label: 'Furniture', icon: Sofa },
  { value: 'lifestyle', label: 'Lifestyle', icon: Heart },
  { value: 'outdoor', label: 'Outdoor', icon: TreePine },
  { value: 'kitchen', label: 'Kitchen', icon: ChefHat },
  { value: 'bedroom', label: 'Bedroom', icon: Bed },
  { value: 'workspace', label: 'Workspace', icon: Briefcase },
];

/**
 * Desktop drawer form
 */
function DrawerForm({ isOpen, initialData, onSave, onClose }: SpaceDetailsFormProps) {
  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [authorName, setAuthorName] = useState(initialData?.author_name || '');
  const [category, setCategory] = useState(initialData?.category || '');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  // ESC key handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = useCallback(
    (e?: FormEvent) => {
      e?.preventDefault();
      const trimmedTitle = title.trim();
      if (!trimmedTitle) return;

      onSave({
        title: trimmedTitle,
        description: description.trim() || undefined,
        author_name: authorName.trim() || undefined,
        category: category || undefined,
      });
    },
    [title, description, authorName, category, onSave]
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full sm:w-[420px] bg-white shadow-2xl overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 bg-white border-b border-slate-100 px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center shadow-md">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-brand-dark">Space Details</h2>
                    <p className="text-xs text-brand-secondary">Add info about your space</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4 text-slate-500" />
                </button>
              </div>
            </div>

            {/* Form Content */}
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Title <span className="text-red-500">*</span>
                </label>
                <input
                  ref={inputRef}
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Minimalist Living Room"
                  className="w-full px-4 py-3 text-sm border border-slate-200 rounded-xl
                    focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent
                    transition-shadow"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your space..."
                  rows={4}
                  className="w-full px-4 py-3 text-sm border border-slate-200 rounded-xl
                    focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent
                    transition-shadow resize-none"
                />
              </div>

              {/* Author Name */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="e.g., Sarah Chen"
                  className="w-full px-4 py-3 text-sm border border-slate-200 rounded-xl
                    focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent
                    transition-shadow"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Category
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {CATEGORIES.map((cat) => {
                    const Icon = cat.icon;
                    const isSelected = category === cat.value;
                    return (
                      <button
                        key={cat.value}
                        type="button"
                        onClick={() => setCategory(isSelected ? '' : cat.value)}
                        className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                          isSelected
                            ? 'bg-brand-primary text-white shadow-md'
                            : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {cat.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 px-4 py-3 rounded-xl text-sm font-medium bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!title.trim()}
                  className="flex-1 px-4 py-3 rounded-xl text-sm font-medium gradient-primary text-white disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
                >
                  Save Details
                </button>
              </div>

              <p className="text-xs text-slate-400 text-center">
                Press ESC to close
              </p>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/**
 * Mobile bottom sheet form
 */
function BottomSheetForm({ isOpen, initialData, onSave, onClose }: SpaceDetailsFormProps) {
  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [authorName, setAuthorName] = useState(initialData?.author_name || '');
  const [category, setCategory] = useState(initialData?.category || '');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  const handleSubmit = useCallback(
    (e?: FormEvent) => {
      e?.preventDefault();
      const trimmedTitle = title.trim();
      if (!trimmedTitle) return;

      onSave({
        title: trimmedTitle,
        description: description.trim() || undefined,
        author_name: authorName.trim() || undefined,
        category: category || undefined,
      });
    },
    [title, description, authorName, category, onSave]
  );

  return (
    <Sheet isOpen={isOpen} onClose={onClose} detent="content">
      <Sheet.Container className="!bg-white !rounded-t-2xl">
        <Sheet.Header>
          <div className="w-12 h-1.5 bg-slate-300 rounded-full mx-auto my-3" />
        </Sheet.Header>
        <Sheet.Content>
          <form onSubmit={handleSubmit} className="px-5 pb-safe">
            {/* Header */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center shadow-md">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-brand-dark">Space Details</h2>
                <p className="text-xs text-brand-secondary">Add info about your space</p>
              </div>
            </div>

            {/* Title */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Title <span className="text-red-500">*</span>
              </label>
              <input
                ref={inputRef}
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Minimalist Living Room"
                className="w-full px-4 py-3 text-base border border-slate-200 rounded-xl
                  focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent"
              />
            </div>

            {/* Description */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your space..."
                rows={3}
                className="w-full px-4 py-3 text-base border border-slate-200 rounded-xl
                  focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent resize-none"
              />
            </div>

            {/* Author Name */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Your Name
              </label>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="e.g., Sarah Chen"
                className="w-full px-4 py-3 text-base border border-slate-200 rounded-xl
                  focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent"
              />
            </div>

            {/* Category */}
            <div className="mb-5">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Category
              </label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => {
                  const Icon = cat.icon;
                  const isSelected = category === cat.value;
                  return (
                    <button
                      key={cat.value}
                      type="button"
                      onClick={() => setCategory(isSelected ? '' : cat.value)}
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium transition-all ${
                        isSelected
                          ? 'bg-brand-primary text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-3 rounded-xl text-sm font-medium bg-slate-100 text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!title.trim()}
                className="flex-1 px-4 py-3 rounded-xl text-sm font-medium gradient-primary text-white disabled:opacity-50"
              >
                Save Details
              </button>
            </div>
          </form>
        </Sheet.Content>
      </Sheet.Container>
      <Sheet.Backdrop onTap={onClose} />
    </Sheet>
  );
}

/**
 * Responsive SpaceDetailsForm - drawer on desktop, bottom sheet on mobile
 */
export function SpaceDetailsForm(props: SpaceDetailsFormProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (isMobile) {
    return <BottomSheetForm {...props} />;
  }
  return <DrawerForm {...props} />;
}
