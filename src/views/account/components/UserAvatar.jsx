import {
  DownOutlined, LoadingOutlined, LogoutOutlined, UserOutlined
} from '@ant-design/icons';
import { ACCOUNT } from '@/constants/routes';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { signOut } from '@/redux/actions/authActions';

const UserAvatar = () => {
  const { profile, isAuthenticating } = useSelector((state) => ({
    profile: state.profile,
    isAuthenticating: state.app.isAuthenticating
  }));
  const [isOpen, setOpen] = useState(false);
  const ref = useRef(null);
  const dispatch = useDispatch();

  useEffect(() => {
    const onClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  if (isAuthenticating) {
    return (
      <div className="user-nav">
        <span>Signing out</span>
        <LoadingOutlined />
      </div>
    );
  }

  return (
    <div className="user-nav" ref={ref}>
      <button
        aria-expanded={isOpen}
        className="user-nav-toggle"
        onClick={() => setOpen((open) => !open)}
        type="button"
      >
        <img alt="" className="user-nav-img" src={profile.avatar} />
        <span className="user-nav-name">{profile.fullname?.split(' ')[0]}</span>
        <DownOutlined />
      </button>
      {isOpen && (
        <div className="user-nav-menu">
          {profile.role !== 'ADMIN' && (
            <Link className="user-nav-link" to={ACCOUNT} onClick={() => setOpen(false)}>
              <UserOutlined />
              My Account
            </Link>
          )}
          <button className="user-nav-link" onClick={() => dispatch(signOut())} type="button">
            <LogoutOutlined />
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
};

export default UserAvatar;
