import React, { useState } from 'react';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required.';
    if (!form.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email.';
    }
    if (!form.message.trim()) newErrors.message = 'Message is required.';
    else if (form.message.trim().length < 10) newErrors.message = 'Message must be at least 10 characters.';
    return newErrors;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setSubmitted(true);
    }
  };

  const inputClass = (field) =>
    `w-full px-4 py-2.5 rounded-lg border text-sm bg-white dark:bg-gray-700 dark:text-white
     outline-none transition-all duration-200 focus:ring-2 focus:ring-blue-300 dark:focus:ring-blue-700
     ${errors[field]
       ? 'border-red-400 dark:border-red-500'
       : 'border-gray-200 dark:border-gray-600 focus:border-blue-400 dark:focus:border-blue-500'}`;

  return (
    <section className="section-card">
      <h2 className="section-title">Contact</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Info */}
        <div>
          <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
            Feel free to reach out for collaborations, project inquiries, or just to say hello!
          </p>
          <div className="space-y-3">
            {[
              { icon: '📧', label: 'trinidademerlito@gmail.com' },
              { icon: '📱', label: '+63 123 456 7890' },
              { icon: '📍', label: 'Baguio City, Benguet, PH' },
              { icon: '🔗', label: 'github.com/trinidademerlito' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
                <span className="text-base">{item.icon}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        {submitted ? (
          <div className="flex flex-col items-center justify-center bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-8 text-center">
            <div className="text-4xl mb-3">✅</div>
            <h3 className="font-semibold text-green-700 dark:text-green-400 mb-1">Message Sent!</h3>
            <p className="text-sm text-green-600 dark:text-green-500">Thanks for reaching out. I'll get back to you soon.</p>
            <button
              onClick={() => { setForm({ name: '', email: '', message: '' }); setSubmitted(false); }}
              className="mt-4 text-sm text-blue-600 dark:text-blue-400 underline"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Trinidad, Emerlito III M."
                className={inputClass('name')}
              />
              {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="trinidademerlito@gmail.com"
                className={inputClass('email')}
              />
              {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={4}
                placeholder="Hi Emerlito, I'd like to work with you on..."
                className={inputClass('message')}
              />
              {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
            </div>
            <button
              type="submit"
              className="w-full py-2.5 px-6 bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white text-sm font-semibold rounded-lg transition-all duration-200"
            >
              Send Message →
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default Contact;