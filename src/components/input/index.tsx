/* eslint-disable no-underscore-dangle */
/* eslint-disable no-param-reassign */
/* eslint-disable @typescript-eslint/ban-ts-comment */
import React, { forwardRef, useState, useEffect } from 'react';
import { ButtonBase, TextField } from '@material-ui/core';
import { Autocomplete } from '@material-ui/lab';
import {
  AddAPhoto as AddAPhotoIcon,
  Description as DescriptionIcon,
} from '@material-ui/icons';
import { useFormContext } from 'react-hook-form';

import DatePicker from '../datePicker';

import styles from './index.module.css';

interface AutoCompleteInputProps {
  id: string;
  label: string;
  lookups: any[];
  required: boolean;
}

interface Props {
  label: string;
  id: string;
  type: string;
  ref: any;
  lookups?: any;
  required?: boolean;
}

interface UploadProps {
  label: string;
  type: string;
  ref: any;
  id: string;
}

const Upload: React.FC<UploadProps> = forwardRef(
  ({ label, type, id }, ref: any) => {
    let acceptValues = 'image/png, image/jpeg';
    if (type === 'file') {
      acceptValues = 'image/png, image/jpeg, application/pdf, application/docx';
    }
    const [inputFileName, setInputFileName] = useState('');
    return (
      <>
        <input
          id={id}
          style={{ display: 'none' }}
          type="file"
          accept={acceptValues}
          ref={ref}
          name={id}
          onChange={() => setInputFileName('Upload File Selected')}
        />
        <label htmlFor={id}>
          <ButtonBase
            className={styles.uploadContainer}
            style={{
              borderRadius: '5px',
              background: '#FFF',
              border: '1px dashed #A2A2A2',
            }}
            component="span"
          >
            <div
              style={{
                color: '#A1A1A1',
                display: 'flex',
                flexDirection: 'column',
                fontSize: '10px',
                alignItems: 'center',
                padding: '32px 0px 0px',
                height: '100%',
              }}
            >
              {type === 'capture' ? (
                <AddAPhotoIcon htmlColor="inherit" />
              ) : (
                <DescriptionIcon htmlColor="inherit" />
              )}
              <p className={styles.uploadLabel}>{label}</p>
              {type === 'file' && !inputFileName && (
                <p className={styles.uSupText}>Supports PNG, JPG, PDF, DOC</p>
              )}
              {inputFileName && (
                <p className={styles.fileName}>{inputFileName}</p>
              )}
            </div>
          </ButtonBase>
        </label>
      </>
    );
  },
);

const AutoCompleteInput: React.FC<AutoCompleteInputProps> = ({
  id,
  label,
  lookups,
  required,
}) => {
  const { register, setValue } = useFormContext();

  useEffect(() => {
    register(id, {
      validate: (value) => {
        return (value && value.length) || 'This is required.';
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [register]);
  // Null check on lookups
  const filteredLookups = lookups.filter((lookup) => {
    if (lookup.title) {
      return true;
    }
    return false;
  });
  return (
    <Autocomplete
      id={id}
      options={filteredLookups}
      onChange={(e, options: any) => setValue(id, options.title)}
      freeSolo
      getOptionLabel={(option: any) => option.title}
      getOptionDisabled={(option: any) => option.title === 'Type to add'}
      fullWidth
      renderInput={(params) => (
        <TextField
          {...params}
          variant="outlined"
          label={label}
          style={{
            margin: '8px 0px',
            backgroundColor: '#fff',
          }}
          required={required}
          onChange={(e) => setValue(id, e.target.value)}
        />
      )}
    />
  );
};

const Input: React.FC<Props> = forwardRef(
  ({ id, label, type, lookups, required = false }, ref) => {
    const options = (lookups &&
      [{ title: 'Type to add' }].concat(
        lookups.map((item: any) => {
          return { title: item };
        }),
      )) || [{ title: 'Type to add' }];

    switch (type) {
      case 'date':
        return <DatePicker label={label} id={id} />;
      case 'upload':
        return <Upload label={label} type="file" ref={ref} id={id} />;
      case 'upload/capture':
        return <Upload label={label} type="capture" ref={ref} id={id} />;
      case 'lookup':
        return (
          <AutoCompleteInput
            id={id}
            label={label}
            required={required}
            lookups={options}
          />
        );
      default:
        return (
          <TextField
            id={id}
            variant="outlined"
            label={label}
            style={{
              margin: '8px 0px',
              backgroundColor: '#fff',
            }}
            fullWidth
            multiline={type === 'text box'}
            rows={5}
            type="input"
            inputRef={ref}
            name={id}
            required={required}
          />
        );
    }
  },
);

export default Input;
