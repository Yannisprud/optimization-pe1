import { memo, useState } from "react";

type Photo = {
  src: string;
  name: string;
  type?: string;
  dateAdded: number;
  isObjectUrl?: boolean;
};

type PhotoItemProps = {
  photo: Photo;
  onRemove: (src: string) => void;
  onSelect: (photo: Photo) => void;
  onRename: (photo: Photo, name: string) => void;
};

function PhotoItem({ photo, onRemove, onSelect, onRename }: PhotoItemProps) {
  const [isRenaming, setIsRenaming] = useState(false);
  const [name, setName] = useState(photo.name);

  function saveName() {
    const trimmedName = name.trim();
    if (!trimmedName) return;
    onRename(photo, trimmedName);
    setIsRenaming(false);
  }

  function cancelRename() {
    setName(photo.name);
    setIsRenaming(false);
  }

  return (
    <li className="group flex items-center gap-4 rounded-xl border border-stone-200/80 bg-white p-3 transition duration-200 hover:-translate-y-0.5 hover:border-amber-900/20 hover:shadow-lg hover:shadow-stone-900/5">
      <button type="button" onClick={() => onSelect(photo)} aria-label={`View ${photo.name}`} className="shrink-0 overflow-hidden rounded-lg focus-visible:outline-2 focus-visible:outline-amber-700">
        <img
          src={photo.src}
          alt=""
          width="80"
          height="80"
          className="h-20 w-20 rounded-lg object-cover transition duration-300 group-hover:scale-105"
        />
      </button>

      <div className="min-w-0 flex-1">
        {isRenaming ? (
          <form onSubmit={(event) => { event.preventDefault(); saveName(); }}>
            <label className="sr-only" htmlFor={`photo-name-${photo.src}`}>Photo filename</label>
            <input id={`photo-name-${photo.src}`} autoFocus value={name} onChange={(event) => setName(event.target.value)} onKeyDown={(event) => { if (event.key === "Escape") cancelRename(); }} className="w-full rounded-md border border-stone-300 px-2 py-1 text-sm text-stone-900 outline-none focus:border-amber-700 focus:ring-2 focus:ring-amber-700/10" />
            <div className="mt-2 flex gap-2">
              <button type="submit" disabled={!name.trim()} className="rounded-md bg-stone-900 px-2.5 py-1 text-xs font-medium text-white hover:bg-stone-700 disabled:opacity-50">Save</button>
              <button type="button" onClick={cancelRename} className="rounded-md px-2.5 py-1 text-xs font-medium text-stone-600 hover:bg-stone-100">Cancel</button>
            </div>
          </form>
        ) : (
          <>
            <button type="button" onClick={() => onSelect(photo)} className="block w-full text-left">
              <span className="block truncate font-medium text-stone-800 group-hover:text-amber-900">{photo.name}</span>
              <span className="mt-1 block text-xs text-stone-400">View photograph</span>
            </button>
            <button type="button" onClick={() => { setName(photo.name); setIsRenaming(true); }} aria-label={`Rename ${photo.name}`} title="Rename photo" className="mt-1 inline-flex items-center gap-1 rounded text-xs text-stone-500 hover:text-amber-800 focus-visible:outline-2 focus-visible:outline-amber-700">
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-3.5 w-3.5" stroke="currentColor" strokeWidth="1.7"><path strokeLinecap="round" strokeLinejoin="round" d="m13.5 3.5 3 3M3 17l3.8-.8L16 7a2.1 2.1 0 0 0-3-3L3.8 13.2 3 17Z" /></svg>
              Rename
            </button>
          </>
        )}
      </div>

      <button type="button" onClick={() => onRemove(photo.src)} aria-label={`Remove ${photo.name}`} className="rounded-lg px-3 py-2 text-xs font-medium text-stone-500 transition hover:bg-red-50 hover:text-red-700">
        Remove
      </button>
    </li>
  );
}

export default memo(PhotoItem);
