'use client';

import type { Option } from '@/content/tools/types';
import styles from './tools.module.css';

/** Tek ya da çok seçimli düğme grubu */
export default function Choice({ legend, options, value, multiple, onChange }: {
  legend: string; options: Option[]; value: string[]; multiple?: boolean; onChange: (v: string[]) => void;
}) {
  const toggle = (id: string) => {
    if (multiple) onChange(value.includes(id) ? value.filter((x) => x !== id) : [...value, id]);
    else onChange([id]);
  };
  return (
    <fieldset className={styles.field}>
      <legend>{legend}</legend>
      <div className={styles.options}>
        {options.map((o) => (
          <label key={o.id} className={`${styles.option} ${value.includes(o.id) ? styles.optionOn : ''}`}>
            <input type={multiple ? 'checkbox' : 'radio'} name={legend} checked={value.includes(o.id)} onChange={() => toggle(o.id)} />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
