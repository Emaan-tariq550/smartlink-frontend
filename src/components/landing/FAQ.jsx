import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';

const faqs = [
  {
    question: 'Is SmartLink AI really free to use?',
    answer:
      'Yes! Our Free plan gives you 50 links per month with basic analytics and QR code generation, no credit card required.',
  },
  {
    question: 'Can I customize my short links?',
    answer:
      'Absolutely. Pro and Business plans let you create custom aliases, add tags, categories, and organize links into folders.',
  },
  {
    question: 'Do you offer an API for developers?',
    answer:
      'Yes, our Business plan includes full REST API access to create, manage, and analyze links programmatically.',
  },
  {
    question: 'How accurate is the click analytics?',
    answer:
      'We track clicks in real time including device, browser, OS, country, city, and referrer data with bot filtering applied.',
  },
  {
    question: 'Can I cancel my subscription anytime?',
    answer: 'Yes, you can upgrade, downgrade, or cancel your subscription at any time from your account settings.',
  },
];

const FAQItem = ({ faq, isOpen, onClick }) => {
  return (
    <div className="border-b border-slate-100 dark:border-slate-800">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between py-5 text-left gap-4"
      >
        <span className="font-medium text-sm sm:text-base">{faq.question}</span>
        <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }}>
          <FiChevronDown className="text-slate-400 flex-shrink-0" />
        </motion.span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="text-sm text-slate-500 dark:text-slate-400 pb-5 pr-8 leading-relaxed">{faq.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative py-16 sm:py-20 md:py-28 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-primary-600 dark:text-primary-400 font-semibold text-xs sm:text-sm uppercase tracking-wider">
            FAQ
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl mt-3">
            Frequently asked <span className="gradient-text">questions</span>
          </h2>
        </div>

        <div>
          {faqs.map((faq, i) => (
            <FAQItem
              key={faq.question}
              faq={faq}
              isOpen={openIndex === i}
              onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;