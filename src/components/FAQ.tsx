import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'The quick fox jumps over the lazy dog',
      answer: 'This is a very smart answer. This is a very smart answer. This is a very smart answer. This is a very smart answer.'
    },
    {
      question: 'The quick fox jumps over the lazy dog',
      answer: 'This is a very smart answer. This is a very smart answer. This is a very smart answer. This is a very smart answer.'
    },
    {
      question: 'The quick fox jumps over the lazy dog',
      answer: 'This is a very smart answer. This is a very smart answer. This is a very smart answer. This is a very smart answer.'
    },
    {
      question: 'The quick fox jumps over the lazy dog',
      answer: 'This is a very smart answer. This is a very smart answer. This is a very smart answer. This is a very smart answer.'
    },
    {
      question: 'The quick fox jumps over the lazy dog',
      answer: 'This is a very smart answer. This is a very smart answer. This is a very smart answer. This is a very smart answer.'
    },
    {
      question: 'The quick fox jumps over the lazy dog',
      answer: 'This is a very smart answer. This is a very smart answer. This is a very smart answer. This is a very smart answer.'
    },
    {
      question: 'The quick fox jumps over the lazy dog',
      answer: 'This is a very smart answer. This is a very smart answer. This is a very smart answer. This is a very smart answer.'
    },
    {
      question: 'The quick fox jumps over the lazy dog',
      answer: 'This is a very smart answer. This is a very smart answer. This is a very smart answer. This is a very smart answer.'
    },
    {
      question: 'The quick fox jumps over the lazy dog',
      answer: 'This is a very smart answer. This is a very smart answer. This is a very smart answer. This is a very smart answer.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">FAQ</h2>
          <p className="text-gray-600">
            We have gathered the most Frequently Asked Questions from our patients for your convenience.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg shadow-sm">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors duration-200"
                >
                  <span className="font-medium text-gray-900 text-sm">{faq.question}</span>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500" />
                  )}
                </button>
                {openIndex === index && (
                  <div className="px-4 pb-4">
                    <p className="text-gray-600 text-sm">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;