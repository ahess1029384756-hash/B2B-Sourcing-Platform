
import React from 'react';
import './ProtectionSection.css';
import prot1 from './images7/ordering.png'
import prot2 from './images7/payment.png'
import prot3 from './images7/shipment.png'
import prot4 from './images7/after-sales.png'

const ProtectionSection = () => {
  const protections = [
    {
      title: 'Ordering',
      icon: prot1,
      items: [
        'Opt for our Secured Trading Service',
        'Refunds available',
      ],
    },
    {
      title: 'Payment',
      icon: prot2,
      items: [
        'Flexible batch payment',
        'Multiple payment methods',
      ],
    },
    {
      title: 'Shipment',
      icon: prot3,
      items: [
        'Prompt shipment',
        'Trackable logistics updates',
      ],
    },
    {
      title: 'After-sales',
      icon: prot4,
      items: [
        'Confirm receipt to complete your order',
        'Ongoing after-sales support',
      ],
    },
  ];

  return (
    <section className="protection-section">
      <div className="protection-container">
        <h2 className="protection-title">
          From payment to delivery, we protect your trading
        </h2>

        <div className="protection-cards">
          {protections.map((card, index) => (
            <div key={index} className="protection-card">
              <div className="card-icon">
                <img src={card.icon} alt={card.title} />
              </div>
              <h3 className="card-title">{card.title}</h3>
              <ul className="card-list">
                {card.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <a href="https://trading.made-in-china.com/hellobuyer?pv_id=1jceimtouf10&faw_id=1jcejq6sef0a&bv_id=1jcejq6sg61a" className="learn-more-btn">
          Learn more
        </a>
      </div>
    </section>
  );
};

export default ProtectionSection;