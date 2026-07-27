import React from 'react';
import { motion } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import Button from '../common/Button';

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'For individuals just getting started.',
    features: ['50 links / month', 'Basic analytics', 'QR code generation', 'Community support'],
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$9',
    period: '/month',
    description: 'For creators and growing businesses.',
    features: [
      'Unlimited links',
      'Advanced analytics',
      'Custom aliases',
      'Password protection',
      'Priority support',
    ],
    highlighted: true,
  },
  {
    name: 'Business',
    price: '$29',
    period: '/month',
    description: 'For teams that need scale and control.',
    features: [
      'Everything in Pro',
      'Team collaboration',
      'Developer API access',
      'Custom domains',
      'Dedicated support',
    ],
    highlighted: false,
  },
];

const Pricing = () => {
  const navigate = useNavigate();

  return (
    <section id="pricing" className="relative py-16 sm:py-20 md:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-primary-600 dark:text-primary-400 font-semibold text-xs sm:text-sm uppercase tracking-wider">
            Pricing
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl mt-3">
            Plans that <span className="gradient-text">grow with you</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className={`relative rounded-2xl p-6 sm:p-8 border transition-all duration-300 ${
                plan.highlighted
                  ? 'border-primary-500 bg-gradient-to-b from-primary-50 to-white dark:from-primary-500/10 dark:to-slate-900 shadow-xl shadow-primary-500/10 md:-translate-y-4'
                  : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 card-shadow'
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary-600 to-accent-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  Most Popular
                </span>
              )}
              <h3 className="font-display font-semibold text-lg mb-1">{plan.name}</h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-5">{plan.description}</p>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="font-display font-bold text-3xl sm:text-4xl">{plan.price}</span>
                <span className="text-sm text-slate-400">{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5 text-sm">
                    <span className="w-5 h-5 rounded-full bg-primary-100 dark:bg-primary-500/20 flex items-center justify-center flex-shrink-0">
                      <FiCheck size={12} className="text-primary-600 dark:text-primary-400" />
                    </span>
                    <span className="text-slate-600 dark:text-slate-300">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                variant={plan.highlighted ? 'primary' : 'secondary'}
                className="w-full"
                onClick={() => navigate('/signup')}
              >
                Get Started
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;