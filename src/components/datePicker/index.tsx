import React from 'react';
import { KeyboardDatePicker } from '@material-ui/pickers';
import { Controller, useFormContext } from 'react-hook-form';

interface Props {
  label: string;
  id: string;
}

const DatePicker: React.FC<Props> = ({ label, id }): React.ReactElement => {
  const { control } = useFormContext();

  return (
    <Controller
      name={id}
      defaultValue={new Date()}
      control={control}
      rules={{ required: true }}
      render={({ onChange, value }) => (
        <KeyboardDatePicker
          disableToolbar
          variant="inline"
          format="MM-DD-YYYY"
          label={label}
          value={value}
          fullWidth
          style={{ margin: '8px 0px' }}
          onChange={(e) => {
            if (e) {
              onChange(e.toDate());
            }
          }}
          id={id}
        />
      )}
    />
  );
};

export default DatePicker;
