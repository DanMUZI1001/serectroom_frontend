import { useEffect, useState } from 'react';

export default function Avatar({ id, nickname, avatarUpdatedAt, className = '' }) {
  const [imageFailed, setImageFailed] = useState(false);
  useEffect(() => setImageFailed(false), [id, avatarUpdatedAt]);
  return <span className={`avatar ${className}`.trim()} aria-hidden="true">
    {id && avatarUpdatedAt && !imageFailed
      ? <img src={`/api/avatars/${id}?v=${avatarUpdatedAt}`} alt="" onError={() => setImageFailed(true)} />
      : <span className="material-symbols-outlined avatar-symbol">person</span>}
  </span>;
}
