import PropType from 'prop-types';
import React from 'react';
import AppModal from 'react-modal';

AppModal.setAppElement('#app');

const Modal = ({
  isOpen, onRequestClose, label, children
}) => (
  <AppModal
    className="modal"
    overlayClassName="modal-overlay"
    closeTimeoutMS={200}
    contentLabel={label}
    isOpen={isOpen}
    onRequestClose={onRequestClose}
    shouldCloseOnOverlayClick
  >
    {children}
  </AppModal>
);

Modal.defaultProps = {
  label: 'Dialog'
};

Modal.propTypes = {
  isOpen: PropType.bool.isRequired,
  onRequestClose: PropType.func.isRequired,
  label: PropType.string,
  children: PropType.oneOfType([
    PropType.arrayOf(PropType.node),
    PropType.node
  ]).isRequired
};

export default Modal;
