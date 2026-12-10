import PropType from 'prop-types';
import React from 'react';

const MessageDisplay = ({
  message, description, buttonLabel, action, icon
}) => (
  <div className="message-display">
    {icon && <div className="message-display-icon">{icon}</div>}
    <h2 className="message-display-title">{message}</h2>
    {description && <p className="message-display-desc">{description}</p>}
    {action && (
      <button className="button" onClick={action} type="button">
        {buttonLabel}
      </button>
    )}
  </div>
);

MessageDisplay.defaultProps = {
  description: undefined,
  buttonLabel: 'Okay',
  action: undefined,
  icon: null
};

MessageDisplay.propTypes = {
  message: PropType.string.isRequired,
  description: PropType.string,
  buttonLabel: PropType.string,
  action: PropType.func,
  icon: PropType.node
};

export default MessageDisplay;
