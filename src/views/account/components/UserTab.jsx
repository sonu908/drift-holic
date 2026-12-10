import PropType from 'prop-types';
import React, { useState } from 'react';

// Tabs: pass children with `id` and `label` props; renders the active child's content.
const UserTab = ({ children, initialTab }) => {
  const tabs = React.Children.toArray(children);
  const [activeTab, setActiveTab] = useState(
    tabs.some((t) => t.props.id === initialTab) ? initialTab : tabs[0].props.id
  );

  return (
    <div className="user-tab">
      <div className="user-tab-nav" role="tablist">
        {tabs.map((tab) => (
          <button
            aria-selected={tab.props.id === activeTab}
            className={`user-tab-item ${tab.props.id === activeTab ? 'is-active' : ''}`}
            key={tab.props.id}
            onClick={() => setActiveTab(tab.props.id)}
            role="tab"
            type="button"
          >
            {tab.props.label}
          </button>
        ))}
      </div>
      <div className="user-tab-content" role="tabpanel">
        {tabs.find((tab) => tab.props.id === activeTab)?.props.children}
      </div>
    </div>
  );
};

UserTab.defaultProps = {
  initialTab: ''
};

UserTab.propTypes = {
  children: PropType.node.isRequired,
  initialTab: PropType.string
};

export default UserTab;
