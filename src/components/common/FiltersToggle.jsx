import { CloseOutlined } from '@ant-design/icons';
import { useModal } from '@/hooks';
import PropType from 'prop-types';
import React from 'react';
import Filters from './Filters';
import Modal from './Modal';

// Renders `children` as the trigger and opens the filter panel in a modal.
const FiltersToggle = ({ children }) => {
  const { isOpenModal, onOpenModal, onCloseModal } = useModal();

  return (
    <>
      {children({ onClick: onOpenModal })}
      <Modal isOpen={isOpenModal} onRequestClose={onCloseModal} label="Filter products">
        <Filters closeModal={onCloseModal} />
        <button
          aria-label="Close filters"
          className="modal-close-button"
          onClick={onCloseModal}
          type="button"
        >
          <CloseOutlined />
        </button>
      </Modal>
    </>
  );
};

FiltersToggle.propTypes = {
  children: PropType.func.isRequired
};

export default FiltersToggle;
