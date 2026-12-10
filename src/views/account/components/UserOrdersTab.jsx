import { ShoppingOutlined } from '@ant-design/icons';
import { MessageDisplay } from '@/components/common';
import { SHOP } from '@/constants/routes';
import { displayDate, displayMoney } from '@/helpers/utils';
import React from 'react';
import { useSelector } from 'react-redux';
import { Link, useHistory } from 'react-router-dom';

const PAYMENT_LABELS = { card: 'Card', cod: 'Cash on Delivery' };

const UserOrdersTab = () => {
  const orders = useSelector((state) => state.orders.filter((o) => o.userId === state.auth?.id));
  const history = useHistory();

  if (orders.length === 0) {
    return (
      <MessageDisplay
        icon={<ShoppingOutlined />}
        message="No orders yet"
        description="When you place an order it will show up here."
        action={() => history.push(SHOP)}
        buttonLabel="Start Shopping"
      />
    );
  }

  return (
    <div className="orders">
      {orders.map((order) => (
        <article className="order-card" key={order.id}>
          <header className="order-card-head">
            <div>
              <span className="order-card-label">Order</span>
              <strong>{`#${order.id}`}</strong>
            </div>
            <div>
              <span className="order-card-label">Placed</span>
              <strong>{displayDate(order.date)}</strong>
            </div>
            <div>
              <span className="order-card-label">Payment</span>
              <strong>{PAYMENT_LABELS[order.paymentType] || order.paymentType}</strong>
            </div>
            <div>
              <span className="order-card-label">Total</span>
              <strong className="text-accent">{displayMoney(order.total)}</strong>
            </div>
            <span className="order-card-status">Processing</span>
          </header>
          <ul className="order-card-items">
            {order.items.map((item) => (
              <li key={item.id}>
                <img src={item.image} alt="" />
                <Link to={`/product/${item.id}`}>{item.name}</Link>
                <span>{`× ${item.quantity}`}</span>
                <strong>{displayMoney(item.price * item.quantity)}</strong>
              </li>
            ))}
          </ul>
          <footer className="order-card-foot">
            {`Shipping to ${order.shipping.fullname}, ${order.shipping.address}`}
            {order.shipping.isExpress ? ' • Express delivery' : ' • Standard delivery'}
          </footer>
        </article>
      ))}
    </div>
  );
};

export default UserOrdersTab;
