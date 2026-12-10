import { EditOutlined, LogoutOutlined } from '@ant-design/icons';
import { ImageLoader } from '@/components/common';
import { ACCOUNT_EDIT } from '@/constants/routes';
import { displayDate } from '@/helpers/utils';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { signOut } from '@/redux/actions/authActions';

const Detail = ({ label, value }) => (
  <div className="user-profile-detail">
    <span>{label}</span>
    {value ? <strong>{value}</strong> : <em className="text-subtle">Not set</em>}
  </div>
);

const UserAccountTab = () => {
  const profile = useSelector((state) => state.profile);
  const dispatch = useDispatch();

  return (
    <div className="user-profile">
      <div className="user-profile-banner">
        <ImageLoader alt="" className="user-profile-banner-img" src={profile.banner} />
        <div className="user-profile-avatar">
          <ImageLoader alt={profile.fullname} className="user-profile-img" src={profile.avatar} />
        </div>
      </div>
      <div className="user-profile-body">
        <div className="user-profile-head">
          <h2 className="user-profile-name">{profile.fullname}</h2>
          <div className="user-profile-actions">
            <Link className="button button-small" to={ACCOUNT_EDIT}>
              <EditOutlined />
              Edit Profile
            </Link>
            <button className="button button-small button-outline" onClick={() => dispatch(signOut())} type="button">
              <LogoutOutlined />
              Sign Out
            </button>
          </div>
        </div>
        <div className="user-profile-details">
          <Detail label="Email" value={profile.email} />
          <Detail label="Mobile" value={profile.mobile?.value ? `+${profile.mobile.value}` : ''} />
          <Detail label="Address" value={profile.address} />
          <Detail label="Member Since" value={profile.dateJoined ? displayDate(profile.dateJoined) : ''} />
        </div>
      </div>
    </div>
  );
};

export default UserAccountTab;
