/**
 * AROMA HOUSE - Order Page Controller
 * Populates selected fragrance, format (Attar/Perfume), volume, PKR total,
 * and sends formatted order directly to WhatsApp (0309 6539946).
 */

document.addEventListener('DOMContentLoaded', () => {
  if (typeof AROMA_PRODUCTS === 'undefined') return;

  const params = new URLSearchParams(window.location.search);
  const initialProductId = params.get('product') || 'aroma-supreme';
  const initialFormat = params.get('format') === 'perfume' ? 'perfume' : 'attar';
  const initialSize = params.get('size') || '3 ml';

  const productSelect = document.getElementById('order-product-select');
  const formatButtons = document.querySelectorAll('.order-format-btn');
  const sizeButtons = document.querySelectorAll('.order-size-btn');
  const qtyInput = document.getElementById('order-quantity');

  const previewImg = document.getElementById('order-preview-img');
  const previewName = document.getElementById('order-preview-name');
  const previewCat = document.getElementById('order-preview-cat');
  const unitPriceEl = document.getElementById('order-unit-price');
  const totalPriceEl = document.getElementById('order-total-price');

  const orderForm = document.getElementById('aroma-order-form');
  const confirmBox = document.getElementById('order-confirmation-box');
  const confirmIdEl = document.getElementById('confirm-order-id');
  const confirmSummaryEl = document.getElementById('confirm-order-summary');
  const waDirectLink = document.getElementById('confirm-wa-link');

  let currentProduct = AROMA_PRODUCTS.find(p => p.id === initialProductId) || AROMA_PRODUCTS[0];
  let currentFormat = initialFormat;
  let currentSize = initialSize;

  // Populate product dropdown
  AROMA_PRODUCTS.forEach(p => {
    const opt = document.createElement('option');
    opt.value = p.id;
    opt.textContent = p.name;
    if (p.id === currentProduct.id) opt.selected = true;
    productSelect.appendChild(opt);
  });

  function parsePKR(priceStr) {
    return parseInt(String(priceStr).replace(/[^0-9]/g, ''), 10) || 0;
  }

  function formatPKR(amount) {
    return 'PKR ' + amount.toLocaleString('en-US');
  }

  function getSizeOptionsForFormat(fmt) {
    return fmt === 'perfume' ? ['3 ml', '5 ml', '10 ml'] : ['3 ml', '6 ml', '12 ml'];
  }

  function syncUI() {
    // Update format buttons
    formatButtons.forEach(btn => {
      const isAct = btn.getAttribute('data-format') === currentFormat;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-pressed', String(isAct));
    });

    // Ensure currentSize is valid for currentFormat
    const validSizes = getSizeOptionsForFormat(currentFormat);
    if (!validSizes.includes(currentSize)) {
      currentSize = validSizes[0];
    }

    // Update size buttons
    const pricesObj = currentFormat === 'perfume' ? currentProduct.perfumePrices : currentProduct.attarPrices;
    sizeButtons.forEach((btn, idx) => {
      const s = validSizes[idx];
      btn.textContent = s;
      btn.setAttribute('data-size', s);
      const isAct = s === currentSize;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-pressed', String(isAct));
    });

    // Update preview image (if Aroma White Attar selected, fallback cleanly to its Perfume photo)
    const imgSrc = currentFormat === 'perfume'
      ? (currentProduct.perfumeVisual || currentProduct.visual)
      : (currentProduct.id === 'aroma-white' ? (currentProduct.perfumeVisual || currentProduct.visual) : currentProduct.visual);
    if (previewImg) {
      previewImg.src = imgSrc;
      previewImg.alt = `${currentProduct.name} (${currentFormat === 'perfume' ? 'Perfume' : 'Attar'})`;
    }
    if (previewName) previewName.textContent = currentProduct.name;
    if (previewCat) previewCat.textContent = `${currentProduct.category} • ${currentFormat === 'perfume' ? 'Perfume Spray' : 'Concentrated Attar'}`;

    const unitStr = pricesObj[currentSize] || Object.values(pricesObj)[0];
    const unitNum = parsePKR(unitStr);
    const qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
    const totalStr = formatPKR(unitNum * qty);

    if (unitPriceEl) unitPriceEl.textContent = `${unitStr} (${currentSize})`;
    if (totalPriceEl) totalPriceEl.textContent = totalStr;
  }

  productSelect.addEventListener('change', () => {
    currentProduct = AROMA_PRODUCTS.find(p => p.id === productSelect.value) || AROMA_PRODUCTS[0];
    syncUI();
  });

  formatButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      currentFormat = btn.getAttribute('data-format');
      syncUI();
    });
  });

  sizeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      currentSize = btn.getAttribute('data-size');
      syncUI();
    });
  });

  qtyInput.addEventListener('input', syncUI);

  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('cust-name').value.trim();
    const phone = document.getElementById('cust-phone').value.trim();
    const city = document.getElementById('cust-city').value.trim();
    const address = document.getElementById('cust-address').value.trim();
    const notes = document.getElementById('cust-notes').value.trim();

    if (!name || !phone || !city || !address) return;

    const qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
    const pricesObj = currentFormat === 'perfume' ? currentProduct.perfumePrices : currentProduct.attarPrices;
    const unitStr = pricesObj[currentSize];
    const totalStr = formatPKR(parsePKR(unitStr) * qty);
    const fmtLabel = currentFormat === 'perfume' ? 'Perfume' : 'Attar';
    const orderId = 'AH-' + Math.floor(100000 + Math.random() * 900000);

    const waText = [
      `*AROMA HOUSE — New Order (${orderId})*`,
      `• Product: ${currentProduct.name}`,
      `• Format: ${fmtLabel}`,
      `• Volume: ${currentSize}`,
      `• Quantity: ${qty}`,
      `• Unit Price: ${unitStr}`,
      `• Subtotal: ${totalStr} (+ delivery as applicable)`,
      ``,
      `*Customer Details:*`,
      `• Name: ${name}`,
      `• Phone: ${phone}`,
      `• City: ${city}`,
      `• Address: ${address}`,
      notes ? `• Notes: ${notes}` : ''
    ].filter(Boolean).join('\n');

    const waUrl = `https://wa.me/923096539946?text=${encodeURIComponent(waText)}`;

    confirmIdEl.textContent = orderId;
    confirmSummaryEl.textContent = `${currentProduct.name} (${fmtLabel} • ${currentSize} × ${qty}) — ${totalStr}`;
    waDirectLink.href = waUrl;
    confirmBox.classList.add('visible');

    window.open(waUrl, '_blank', 'noopener');
  });

  syncUI();
});
