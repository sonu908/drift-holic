import { WhatsAppOutlined } from '@ant-design/icons';
import { buildWhatsAppLink } from '@/constants/site';
import PropType from 'prop-types';
import React from 'react';

const WhatsAppButton = ({ productName, withLabel }) => (
  <a
    className={`whatsapp-button ${withLabel ? 'whatsapp-button-label' : ''}`}
    href={buildWhatsAppLink(
      productName
        ? `Hi Drift Holic! I'm interested in the ${productName}.`
        : 'Hi Drift Holic! I have a question.'
    )}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={productName ? `Ask about ${productName} on WhatsApp` : 'Chat with us on WhatsApp'}
  >
    <WhatsAppOutlined />
    {withLabel && <span>Ask on WhatsApp</span>}
  </a>
);

WhatsAppButton.defaultProps = {
  productName: '',
  withLabel: false
};

WhatsAppButton.propTypes = {
  productName: PropType.string,
  withLabel: PropType.bool
};

export default WhatsAppButton;
