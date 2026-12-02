import React, { useEffect, useState } from 'react';
import { useClient } from 'sanity';

function formatFileSize(bytes) {
  if (typeof bytes !== 'number' || !Number.isFinite(bytes) || bytes < 0) return null;
  if (bytes < 1024) return `${Math.round(bytes)} B`;
  const units = ['KB', 'MB', 'GB', 'TB'];
  let value = bytes / 1024;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  const digits = value >= 10 || unit === 0 ? 0 : 1;
  return `${value.toFixed(digits)} ${units[unit]}`;
}

function isImageOrVideoField(schemaType) {
  if (schemaType?.name === 'image') return true;
  if (schemaType?.name === 'file') {
    return /video/i.test(String(schemaType?.options?.accept || ''));
  }
  return false;
}

export default function FileSizeInput(props) {
  const showSize = isImageOrVideoField(props.schemaType);
  const client = useClient({ apiVersion: '2025-05-10' });
  const assetRef = showSize ? props.value?.asset?._ref : null;
  const [label, setLabel] = useState(null);

  useEffect(() => {
    if (!assetRef) {
      setLabel(null);
      return undefined;
    }
    let active = true;
    client
      .fetch('*[_id == $id][0].size', { id: assetRef })
      .then((size) => {
        if (!active) return;
        setLabel(formatFileSize(size));
      })
      .catch(() => {
        if (active) setLabel(null);
      });
    return () => {
      active = false;
    };
  }, [assetRef, client]);

  return (
    <>
      {props.renderDefault(props)}
      {showSize && label ? (
        <div style={{ marginTop: 6, fontSize: 12, lineHeight: 1.3 }}>
          File size: {label}
        </div>
      ) : null}
    </>
  );
}
