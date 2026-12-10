import { PageHeader } from '@/components/common';
import { useDocumentTitle, useScrollTop } from '@/hooks';
import React from 'react';
import { useLocation } from 'react-router-dom';
import WishlistContent from '@/views/wishlist/WishlistContent';
import UserAccountTab from '../components/UserAccountTab';
import UserOrdersTab from '../components/UserOrdersTab';
import UserTab from '../components/UserTab';

const Tab = ({ children }) => children;

const UserAccount = () => {
  useScrollTop();
  useDocumentTitle('My Account');
  const { state } = useLocation();

  return (
    <>
      <PageHeader title="My Account" crumbs={[{ label: 'Account' }]} />
      <UserTab initialTab={state?.tab}>
        <Tab id="account" label="Profile"><UserAccountTab /></Tab>
        <Tab id="orders" label="My Orders"><UserOrdersTab /></Tab>
        <Tab id="wishlist" label="Wishlist"><WishlistContent /></Tab>
      </UserTab>
    </>
  );
};

export default UserAccount;
