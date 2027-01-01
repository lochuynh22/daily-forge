const button = document.getElementById('offline-save');
const status = document.getElementById('offline-status');
const supported = 'serviceWorker' in navigator && 'caches' in window && window.isSecureContext;
const workerURL = new URL('./sw.js', document.baseURI).href;
const pageScope = new URL('./', document.baseURI).href;

function refresh(worker) {
  return new Promise((resolve, reject) => {
    const channel = new MessageChannel();
    const timer = setTimeout(() => {
      channel.port1.close();
      reject(new Error('timeout'));
    }, 45000);
    channel.port1.onmessage = event => {
      clearTimeout(timer);
      channel.port1.close();
      if (event.data === true) resolve();
      else reject(new Error('download'));
    };
    worker.postMessage('refresh-offline', [channel.port2]);
  });
}

function installed() {
  status.textContent = 'Đã lưu bộ bài trên thiết bị này.';
  button.textContent = 'Cập nhật bộ bài ngoại tuyến';
}

async function install() {
  button.disabled = true;
  status.textContent = 'Đang tải bộ bài…';
  try {
    const registration = await navigator.serviceWorker.register(workerURL, { type:'module', scope:pageScope });
    const worker = registration.installing || registration.waiting || registration.active;
    if (!worker) throw new Error('unavailable');
    if (worker.state !== 'activated') {
      await new Promise((resolve, reject) => {
        const check = () => {
          if (worker.state === 'activated' || worker.state === 'redundant') {
            worker.removeEventListener('statechange', check);
            if (worker.state === 'activated') resolve(); else reject(new Error('install'));
          }
        };
        worker.addEventListener('statechange', check);
        check();
      });
    } else {
      await refresh(worker);
    }
    installed();
  } catch {
    status.textContent = 'Tải chưa thành công. Kiểm tra kết nối và dung lượng rồi thử lại.';
  } finally {
    button.disabled = false;
  }
}

if (supported) {
  button.onclick = install;
  button.disabled = false;
  try {
    const registration = await navigator.serviceWorker.getRegistration(pageScope);
    if (registration?.active?.scriptURL === workerURL && await caches.has('daily-forge-offline:' + pageScope)) installed();
  } catch {
    status.textContent = 'Trình duyệt đang hạn chế bộ nhớ ngoại tuyến.';
  }
} else {
  button.disabled = true;
  status.textContent = 'Trình duyệt này chưa hỗ trợ tải bộ bài ngoại tuyến.';
}
