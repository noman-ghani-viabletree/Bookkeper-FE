/* eslint-disable jsx-a11y/no-static-element-interactions */
import React from 'react';

interface ChipProps {
  label: string;
  icon?: React.ReactElement;
  onClick: () => void;
}

const Chip: React.FC<ChipProps> = ({ label, icon, onClick }): JSX.Element => {
  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events
    <div className="icon-chip" onClick={onClick}>
      <span style={{ marginRight: 3 }}>{label}</span> {icon}
    </div>
  );
};

export default Chip;
