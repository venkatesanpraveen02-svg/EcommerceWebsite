const fs = require('fs');
const path = require('path');

// Test running script.js and products.js in a mocked browser context
try {
  const productsCode = fs.readFileSync(path.join(__dirname, 'frontend/js/products.js'), 'utf8');
  const scriptCode = fs.readFileSync(path.join(__dirname, 'frontend/js/script.js'), 'utf8');
  
  // Minimal DOM Mock
  const docElements = {};
  global.document = {
    addEventListener: (event, cb) => {
      console.log('Registered event listener:', event);
      if (event === 'DOMContentLoaded') {
        global.triggerDOMContentLoaded = cb;
      }
    },
    getElementById: (id) => {
      if (!docElements[id]) {
        docElements[id] = { innerHTML: '', style: {}, addEventListener: (ev, cb) => {}, removeEventListener: (ev, cb) => {} };
      }
      return docElements[id];
    },
    querySelectorAll: (selector) => {
      return [];
    },
    querySelector: (selector) => {
      return null;
    }
  };
  global.window = {
    location: { href: '', search: '' },
    products: []
  };
  global.localStorage = {
    getItem: (key) => null,
    setItem: (key, val) => {},
    removeItem: (key) => {}
  };
  global.fetch = async (url) => {
    console.log('Mock fetch called for URL:', url);
    return {
      ok: true,
      status: 200,
      json: async () => ({ success: true, products: [] })
    };
  };

  // Run products.js
  eval(productsCode);
  console.log('products.js evaluated. Products array length:', global.products ? global.products.length : products.length);

  // Run script.js
  eval(scriptCode);
  console.log('script.js evaluated.');

  // Trigger DOMContentLoaded
  if (global.triggerDOMContentLoaded) {
    console.log('Triggering DOMContentLoaded...');
    global.triggerDOMContentLoaded();
  }
} catch (err) {
  console.error('Error during execution:', err);
}
