import {
  InstagramOutlined, MailOutlined, WhatsAppOutlined, YoutubeOutlined
} from '@ant-design/icons';
import categories, { categoryPath } from '@/constants/categories';
import * as ROUTES from '@/constants/routes';
import {
  buildWhatsAppLink, INSTAGRAM_URL, SITE_NAME, SUPPORT_EMAIL, YOUTUBE_URL
} from '@/constants/site';
import logo from '@/images/logo.jpg';
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="footer">
    <div className="container footer-grid">
      <div className="footer-brand">
        <img src={logo} alt={SITE_NAME} />
        <p>
          Premium RC cars, crawlers, buggies, parts and batteries for true enthusiasts,
          shipped across India.
        </p>
        <div className="footer-social">
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <InstagramOutlined />
          </a>
          <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
            <YoutubeOutlined />
          </a>
          <a href={buildWhatsAppLink('Hi Drift Holic!')} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
            <WhatsAppOutlined />
          </a>
        </div>
      </div>
      <div className="footer-col">
        <h4>Shop</h4>
        <Link to={ROUTES.SHOP}>All Products</Link>
        {categories.map((cat) => (
          <Link key={cat.slug} to={categoryPath(cat.slug)}>{cat.name}</Link>
        ))}
      </div>
      <div className="footer-col">
        <h4>My Account</h4>
        <Link to={ROUTES.ACCOUNT}>Account &amp; Orders</Link>
        <Link to={ROUTES.WISHLIST}>Wishlist</Link>
        <Link to={ROUTES.FEATURED_PRODUCTS}>Featured</Link>
        <Link to={ROUTES.RECOMMENDED_PRODUCTS}>Recommended</Link>
      </div>
      <div className="footer-col">
        <h4>Get in Touch</h4>
        <a href={buildWhatsAppLink('Hi Drift Holic! I have a question.')} target="_blank" rel="noopener noreferrer">
          <WhatsAppOutlined />
          {' '}
          Chat on WhatsApp
        </a>
        <a href={`mailto:${SUPPORT_EMAIL}`}>
          <MailOutlined />
          {' '}
          {SUPPORT_EMAIL}
        </a>
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
          <InstagramOutlined />
          {' '}
          Follow on Instagram
        </a>
      </div>
    </div>
    <div className="footer-bottom">
      <div className="container footer-bottom-inner">
        <span>
          &copy;
          {` ${new Date().getFullYear()} ${SITE_NAME}. All rights reserved.`}
        </span>
        <Link className="footer-staff-link" rel="nofollow" to={ROUTES.ADMIN_LOGIN}>Staff Login</Link>
      </div>
    </div>
  </footer>
);

export default Footer;
