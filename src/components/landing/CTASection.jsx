import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import Button from '../common/Button';
import LinkBot from '../common/LinkBot';

const CTASection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative py-16 sm:py-20 md:py-24 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl gradient-bg-animated px-6 py-12 sm:px-12 sm:py-16 text-center"
        >
          <div className="relative z-10 flex flex-col items-center">
            <LinkBot size={80} />
            <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-white mt-4 mb-3">
              Ready to simplify your links?
            </h2>
            <p className="text-sm sm:text-base text-white/85 max-w-md mb-8">
              Join thousands of creators, marketers, and developers using SmartLink AI today.
            </p>
            <Button
              variant="secondary"
              className="!bg-white !text-primary-700"
              onClick={() => navigate('/signup')}
            >
              Start Free Today <FiArrowRight />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;