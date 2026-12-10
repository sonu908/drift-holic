import { InstagramOutlined } from '@ant-design/icons';
import { INSTAGRAM_URL } from '@/constants/site';
import communityTruck from '@/images/community-truck.jpg';
import React from 'react';

const CommunityBanner = () => (
  <section className="community" aria-labelledby="community-title">
    <div className="community-text">
      <h2 className="community-title" id="community-title">
        Join the
        <br />
        <span className="text-accent">Drift Holic</span>
        {' '}
        Community
      </h2>
      <p className="community-sub">Share Your Builds • Watch Videos • Get Exclusive Updates</p>
    </div>
    <div className="community-media">
      <img src={communityTruck} alt="" loading="lazy" />
      <a
        className="button button-outline community-follow"
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        <InstagramOutlined />
        Follow Us
      </a>
    </div>
  </section>
);

export default CommunityBanner;
