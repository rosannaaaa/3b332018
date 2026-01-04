/* ==========================================
   1. 商品資料庫
   ========================================== */
const products = [
  { id: 'p1', name: 'Stussy 經典 Logo 短 T', price: 2380, category: 'tops', brand: 'Stussy',
    images: [
      { src: 'stussyblacktee.jpeg', color: '黑色' },
      { src: 'stussywhitetee.jpeg', color: '白色' }
    ],
    colors: ['黑色','白色'], sizes: ['S','M','L','XL']
  },
  { id: 'p2', name: 'Stüssy x Our Legacy Work Shop 衝浪小人Tee 迷彩', price: 2580, category: 'tops', brand: 'Stussy',
    images: [
      { src: 'stussymitsaitee1.jpg', color: '迷彩' },
      { src: 'stussymitsaitee3.jpg', color: '迷彩' }
    ],
    colors: ['迷彩'], sizes: ['M','L','XL']
  },
  { id: 'p3', name: 'STUSSY 卡車帽 NEW ERA 9TWENTY BASIC TRUCKER', price: 2280, category: 'hats', brand: 'Stussy',
    images: [
      { src: 'stussytruckmitsai.jpg', color: '迷彩' },
      { src: 'stussytruckblack.jpg', color: '黑色' },
      { src: 'stussytruckhatsblue.jpg', color: '藍色' }
    ],
    colors: ['迷彩','黑色','藍色'], sizes: ['F']
  },
  { id: 'p4', name: 'Stüssy LOW PROFILE WORKGEAR STRAPBACK (藍/紅/黑)', price: 2080, category: 'hats', brand: 'Stussy',
    images: [
      { src: 'stussyhatsblue.jpg', color: '藍色' },
      { src: 'stussyhatsred.jpg', color: '紅色' },
      { src: 'stussyhatsblack.jpg', color: '黑色' }
    ],
    colors: ['藍色','紅色','黑色'], sizes: ['F']
  },
  { id: 'p5', name: 'LTTT - ASICS AAAA CAP (PINK STRIPE)', price: 2480, category: 'hats', brand: 'LTTT',
    images: [
      { src: 'tokyohatspink.jpg', color: '粉色' },
      { src: 'tokyohatspink1.jpg', color: '粉色' }
    ],
    colors: ['粉色'], sizes: ['F']
  },
  { id: 'p6', name: 'LTTT - ASICS AAAA CAP (YELLOW STRIPE)', price: 2480, category: 'hats', brand: 'LTTT',
    images: [
      { src: 'tokyohatsyellow.jpg', color: '黃色' },
      { src: 'tokyohatsyellow1.jpg', color: '黃色' }
    ],
    colors: ['黃色'], sizes: ['F']
  },
  { id: 'p7', name: 'b.Eeautiful b.e Camo Beanie (綠)', price: 1680, category: 'hats', brand: 'b.Eeautiful',
    images: [
      { src: 'beautifulhatsgreen.jpg', color: '綠色' },
      { src: 'beautifulhatsgreen1.jpg', color: '綠色' }
    ],
    colors: ['綠色'], sizes: ['F']
  },
  { id: 'p8', name: 'b.Eeautiful b.e Camo Beanie (棕)', price: 1680, category: 'hats', brand: 'b.Eeautiful',
    images: [
      { src: 'beautifulhatsbrown.jpg', color: '棕色' },
      { src: 'beautifulhatsbrown1.jpg', color: '棕色' }
    ],
    colors: ['棕色'], sizes: ['F']
  },
  { id: 'p9', name: 'b.Eeautifu b.E Hat (綠迷彩)', price: 1980, category: 'hats', brand: 'b.Eeautiful',
    images: [
      { src: 'beautifulmitsai.jpg', color: '迷彩' },
      { src: 'beautifulmitsai1.jpg', color: '迷彩' }
    ],
    colors: ['迷彩'], sizes: ['F']
  },
  { id: 'p10', name: 'PUSHPUSH 條紋西裝短褲', price: 1280, category: 'bottoms', brand: 'PUSHPUSH',
    images: [
      { src: 'pushpantsblue.jpg', color: '藍條紋' },
      { src: 'pushpantsblack.jpg', color: '黑條紋' }
    ],
    colors: ['藍條紋','黑條紋'], sizes: ['M','L']
  },
  { id: 'p11', name: 'PUSHPUSH 條紋西裝褲', price: 1980, category: 'bottoms', brand: 'PUSHPUSH',
    images: [
      { src: 'pushpushblack.jpg', color: '黑條紋' }
    ],
    colors: ['黑條紋'], sizes: ['M','L','XL']
  },
  { id: 'p12', name: '6CRAYON 格紋長袖襯衫 (軍綠)', price: 1880, category: 'tops', brand: '6CRAYON',
    images: [
      { src: '6crayonshirts.jpg', color: '軍綠' },
      { src: '6crayonshirts1.jpg', color: '軍綠' }
    ],
    colors: ['軍綠'], sizes: ['M','L']
  },
  { id: 'p13', name: '6CRAYON 格紋長袖襯衫 (米白)', price: 1880, category: 'tops', brand: '6CRAYON',
    images: [
      { src: '6crayonshirts2.jpg', color: '米白' },
      { src: '6crayonshirts3.jpg', color: '米白' }
    ],
    colors: ['米白'], sizes: ['M','L']
  },
  { id: 'p14', name: '6CRAYON 皮革分趾鞋', price: 3980, category: 'shoes', brand: '6CRAYON',
    images: [
      { src: '6crayonshoes.jpg', color: '黑' },
      { src: '6crayonshoes1.jpg', color: '黑' }
    ],
    colors: ['黑'], sizes: ['23','24','25']
  },
  { id: 'p15', name: '6cRAyon 皮革瑪麗珍鞋（黑/棕）', price: 3680, category: 'shoes', brand: '6CRAYON',
    images: [
      { src: '6crayonshoes2.jpg', color: '黑' },
      { src: '6crayonshoes3.jpg', color: '棕' }
    ],
    colors: ['黑','棕'], sizes: ['23','24','25']
  },
  { id: 'p16', name: '6cRAyon 雙褶水洗人字紋寬鬆長褲 卡其色 (Unisex)', price: 2480, category: 'bottoms', brand: '6CRAYON',
    images: [
      { src: '6crayonpants.jpg', color: '卡其色' },
      { src: '6crayonpants1.jpg', color: '卡其色' }
    ],
    colors: ['卡其色'], sizes: ['S','M','L']
  },
  { id: 'p17', name: '6CRAYON 打褶長褲', price: 2380, category: 'bottoms', brand: '6CRAYON',
    images: [
      { src: '6crayonpants2.jpg', color: '棕黑色' },
      { src: '6crayonpants3.jpg', color: '棕黑色' }
    ],
    colors: ['棕黑色'], sizes: ['S','M','L']
  },
  { id: 'p18', name: '6cRAyon 蕾絲拼接短版襯衫', price: 1980, category: 'tops', brand: '6CRAYON',
    images: [
      { src: '6crayonshirts4.jpg', color: '白色' },
      { src: '6crayonshirts5.jpg', color: '白色' }
    ],
    colors: ['白色'], sizes: ['F']
  },
  { id: 'p19', name: '6CRAYON 尼龍糖果包', price: 1780, category: 'acc', brand: '6CRAYON',
    images: [
      { src: '6crayonbaggreen.jpg', color: '啞光綠' },
      { src: '6crayonbaggreen1.jpg', color: '啞光綠' }
    ],
    colors: ['啞光綠'], sizes: ['F']
  },
  { id: 'p20', name: '6CRAYON 條紋藥盒帽', price: 1580, category: 'hats', brand: '6CRAYON',
    images: [
      { src: '6crayonhats.jpg', color: '橘標' },
      { src: '6crayonhats1.jpg', color: '黑標' }
    ],
    colors: ['橘標','黑標'], sizes: ['F']
  },
  { id: 'p21', name: '6CRAYON Flat Top Embroidered Patchwork Pillbox Cap (Navy)', price: 1280, category: 'hats', brand: '6CRAYON',
    images: [
      { src: '6crayonhats2.jpg', color: '深藍' },
      { src: '6crayonhats3.jpg', color: '深藍' }
    ],
    colors: ['深藍'], sizes: ['F']
  },
  { id: 'p22', name: 'Jcaesar Studio 賽車鞋', price: 3180, category: 'shoes', brand: 'Jcaesar Studio',
    images: [
      { src: 'jcaesarstudio1.jpg', color: '黑' },
      { src: 'jcaesarstudio2.jpg', color: '黑' }
    ],
    colors: ['黑'], sizes: ['26','27','28']
  },
  { id: 'p23', name: 'JCAESAR STUDIO 雕花樂福鞋', price: 2980, category: 'shoes', brand: 'Jcaesar Studio',
    images: [
      { src: 'jcaesarstudio3.jpg', color: '黑' },
      { src: 'jcaesarstudio4.jpg', color: '黑' }
    ],
    colors: ['黑'], sizes: ['26','27','28']
  },
  { id: 'p24', name: 'LAPHONT 扭曲錶 (金/銀)', price: 3080, category: 'acc', brand: 'LAPHONT',
    images: [
      { src: 'laphont1.jpg', color: '金黑錶帶' },
      { src: 'laphont2.jpg', color: '銀黑錶帶' }
    ],
    colors: ['金黑錶帶','銀黑錶帶'], sizes: ['F']
  },
  { id: 'p25', name: 'LAPHONT 寬面款方形融化錶 銀/金', price: 3080, category: 'acc', brand: 'LAPHONT',
    images: [
      { src: 'laphont3.jpg', color: '銀色' },
      { src: 'laphont4.jpg', color: '金色' }
    ],
    colors: ['銀色','金色'], sizes: ['F']
  },
  { id: 'p26', name: 'en route Aphrodite’s Song Necklace', price: 1080, category: 'acc', brand: 'en route',
    images: [
      { src: 'enroute.jpg', color: '金色' },
      { src: 'enroute1.jpg', color: '銀色' }
    ],
    colors: ['金色','銀色'], sizes: ['F']
  },
  { id: 'p27', name: 'en route Everette Cross Necklace', price: 1180, category: 'acc', brand: 'en route',
    images: [
      { src: 'enroute2.jpg', color: '金色' },
      { src: 'enroute3.jpg', color: '銀色' }
    ],
    colors: ['金色','銀色'], sizes: ['F']
  },
  { id: 'p28', name: 'en route Daisy Pearl Necklace', price: 2180, category: 'acc', brand: 'en route',
    images: [
      { src: 'enroute4.jpg', color: '金色' },
      { src: 'enroute5.jpg', color: '銀色' }
    ],
    colors: ['金色','銀色'], sizes: ['F']
  },
  { id: 'p29', name: 'en route Daisy Molecule Chain', price: 2180, category: 'acc', brand: 'en route',
    images: [
      { src: 'enroute6.jpg', color: '金色' },
      { src: 'enroute7.jpg', color: '銀色' }
    ],
    colors: ['金色','銀色'], sizes: ['F']
  },
  { id: 'p30', name: 'b.Eautiful x LTTT Globe Reusable Bag XL', price: 1280, category: 'acc', brand: 'b.Eeautiful',
    images: [
      { src: 'beautifulbag.jpg', color: '雙面印刷' },
      { src: 'beautifulbag1.jpg', color: '雙面印刷' }
    ],
    colors: ['雙面印刷'], sizes: ['XL']
  },
  { id: 'p31', name: 'b.Eautiful x LTTT Times Reusable Bag Standard (Black / Lime)', price: 1280, category: 'acc', brand: 'LTTT',
    images: [
      { src: 'beautifulltttbag.jpg', color: '雙面印刷' },
      { src: 'beautifulltttbag1.jpg', color: '雙面印刷' }
    ],
    colors: ['雙面印刷'], sizes: ['F']
  },
  { id: 'p32', name: 'b.Eautiful x LTTT Vapor Hat (Fade Denim / Red)', price: 1980, category: 'hats', brand: 'LTTT',
    images: [
      { src: 'lttthats.jpg', color: '牛仔/紅' },
      { src: 'lttthats1.jpg', color: '牛仔/紅' }
    ],
    colors: ['牛仔/紅'], sizes: ['F']
  },
  { id: 'p33', name: 'b.Eautiful x LTTT Vapor Hat (Yellow / Mesh)', price: 1980, category: 'hats', brand: 'LTTT',
    images: [
      { src: 'lttthats2.jpg', color: '黃' },
      { src: 'lttthats3.jpg', color: '黃' }
    ],
    colors: ['黃'], sizes: ['F']
  }
];

/* ==========================================
   2. 全域變數
   ========================================== */
let cart = JSON.parse(localStorage.getItem('ootd_cart')) || [];
let currentUser = JSON.parse(localStorage.getItem('ootd_user')) || null;
let currentModalQty = 1;
let selectedColor = "";
let selectedSize = "";

/* ==========================================
   3. 初始化
   ========================================== */
document.addEventListener('DOMContentLoaded', () => {
  updateCartUI();
  updateUserNav();
  initFilters();
  renderProducts('all');
  initAuthForms();
});

/* ==========================================
   4. 篩選與渲染商品
   ========================================== */
function renderProducts(filterKey){
  const grid = document.getElementById('productGrid');
  if(!grid) return;

  let filtered;
  const categoryMap = { 'all':'all','tops':'tops','bottoms':'bottoms','shoes':'shoes','hats':'hats','acc':'acc' };
  if(filterKey==='all') filtered = products;
  else if(categoryMap[filterKey]) filtered = products.filter(p=>p.category===filterKey);
  else filtered = products.filter(p=>p.brand.toLowerCase()===filterKey.toLowerCase());

  grid.innerHTML = filtered.map(p=>`
    <article class="product-card" onclick="openProductDetail('${p.id}')">
      <div class="product-image">
        <img id="img-${p.id}" src="${p.images[0].src}" alt="${p.name}">
        <button class="add-hint">查看細節</button>
      </div>
      <div class="product-info">
        <p style="font-size:11px;color:#999;">${p.brand}</p>
        <p style="font-size:13px;">${p.name}</p>
        <p style="font-size:12px;">NT$ ${p.price.toLocaleString()}</p>
        <div class="color-options" style="margin-top:5px;">
          ${p.colors.map((c,i)=>`
            <button class="sel-btn" onclick="selectGridColor('${p.id}', ${i}, event)">${c}</button>
          `).join('')}
        </div>
      </div>
    </article>
  `).join('');
}

function initFilters(){
  document.querySelectorAll('.filter-group li').forEach(li=>{
    li.addEventListener('click',()=>{
      document.querySelectorAll('.filter-group li').forEach(i=>i.classList.remove('active'));
      li.classList.add('active');
      renderProducts(li.dataset.filter);
    });
  });
}

// 列表頁顏色切換
function selectGridColor(productId, colorIndex, event){
  event.stopPropagation();
  const p = products.find(p=>p.id===productId);
  if(!p) return;
  const img = document.getElementById(`img-${productId}`);
  if(img && p.images[colorIndex]) img.src = p.images[colorIndex].src;

  const parent = img.closest('.product-card').querySelector('.color-options');
  parent.querySelectorAll('button').forEach(b=>b.classList.remove('active'));
  parent.querySelectorAll('button')[colorIndex].classList.add('active');
}

/* ==========================================
   5. 商品細節彈窗
   ========================================== */
function openProductDetail(id){
  const p = products.find(i=>i.id===id);
  if(!p) return;

  currentModalQty = 1;
  selectedColor = p.colors[0];
  selectedSize = p.sizes[0];

  document.getElementById('modalProductName').innerText = p.name;
  document.getElementById('modalProductPrice').innerText = `NT$ ${p.price.toLocaleString()}`;
  document.getElementById('modalProductImg').src = p.images[0].src;
  document.getElementById('purchaseQty').value = currentModalQty;

  const colorArea = document.getElementById('modalColorOptions');
  colorArea.innerHTML = p.colors.map(c=>`
    <button class="sel-btn ${c===selectedColor?'active':''}" onclick="selectColor(this,'${c}','${id}')">${c}</button>
  `).join('');

  const sizeArea = document.querySelector('.size-options');
  sizeArea.innerHTML = p.sizes.map(s=>`
    <button class="sel-btn ${s===selectedSize?'active':''}" onclick="selectSize(this,'${s}')">${s}</button>
  `).join('');

  document.getElementById('addToCartBtn').onclick = ()=> {
    addToCart(p);
  };

  document.getElementById('productDetailModal').style.display = 'flex';
}

function selectColor(btn, color, productId){
  selectedColor = color;
  const p = products.find(i=>i.id===productId);
  if(p){
    const matchedImg = p.images.find(img => img.color === color);
    document.getElementById('modalProductImg').src = matchedImg ? matchedImg.src : p.images[0].src;
  }
  btn.parentElement.querySelectorAll('button').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
}

function selectSize(btn, size){
  selectedSize = size;
  btn.parentElement.querySelectorAll('button').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
}

function changeQty(delta){
  currentModalQty = Math.max(1, currentModalQty + delta);
  document.getElementById('purchaseQty').value = currentModalQty;
}

function closeProductDetail(){
  document.getElementById('productDetailModal').style.display = 'none';
}

/* ==========================================
   6. 購物車
   ========================================== */
function addToCart(p){
  const exist = cart.find(i=>i.id===p.id && i.color===selectedColor && i.size===selectedSize);
  if(exist) exist.qty += currentModalQty;
  else cart.push({id:p.id,name:p.name,price:p.price,img:p.images.find(img=>img.color===selectedColor)?.src||p.images[0].src,qty:currentModalQty,color:selectedColor,size:selectedSize});
  saveCart();
  updateCartUI();
  closeProductDetail();
  toggleCart();
}

function saveCart(){ localStorage.setItem('ootd_cart', JSON.stringify(cart)); }

function updateCartUI(){
  const tag = document.getElementById('cart-count-tag');
  const totalQty = cart.reduce((s,i)=>s+Number(i.qty||0),0);
  if(tag) tag.innerText=`購物車 (${totalQty})`;

  const list = document.getElementById('cartItemsList');
  if(!list) return;

  if(cart.length===0){
    list.innerHTML = '<p style="text-align:center;color:#888;margin-top:20px;">購物車是空的</p>';
    document.getElementById('cartTotalText').innerText='NT$ 0';
    return;
  }

  list.innerHTML = cart.map((item,index)=>`
    <div class="cart-item" style="display:flex; gap:10px; margin-bottom:15px; border-bottom:1px solid #eee; padding-bottom:10px;">
      <img src="${item.img}" style="width:60px;height:80px;object-fit:cover;">
      <div style="flex:1;">
        <p style="font-size:13px;margin:0;font-weight:600;">${item.name}</p>
        <p style="font-size:11px;color:#888;margin:2px 0;">${item.color} / ${item.size}</p>
        <p style="font-size:12px;color:#333;margin:0;">NT$ ${item.price.toLocaleString()}</p>
        <div style="display:flex; align-items:center; gap:8px; margin-top:5px;">
          <button onclick="changeCartQty(${index},-1)" style="width:22px;height:22px;">-</button>
          <span style="font-size:13px;">${item.qty}</span>
          <button onclick="changeCartQty(${index},1)" style="width:22px;height:22px;">+</button>
          <button onclick="removeCartItem(${index})" style="margin-left:auto;font-size:11px;color:red;border:none;background:none;cursor:pointer;">刪除</button>
        </div>
      </div>
    </div>
  `).join('');

  const totalAmount = cart.reduce((s,i)=>s+Number(i.price)*Number(i.qty),0);
  document.getElementById('cartTotalText').innerText=`NT$ ${totalAmount.toLocaleString()}`;
}

function changeCartQty(index,delta){
  cart[index].qty = Math.max(1, Number(cart[index].qty)+delta);
  saveCart();
  updateCartUI();
}

function removeCartItem(index){
  cart.splice(index,1);
  saveCart();
  updateCartUI();
}

function toggleCart(){
  document.getElementById('cartDrawer').classList.toggle('open');
  document.getElementById('cartOverlay').classList.toggle('show');
}

/* ==========================================
   7. 會員登入 / 註冊（最終穩定版）
   ========================================== */


/* ===== 開關登入 Modal ===== */
function toggleLogin(){
  const modal = document.getElementById('loginModal');
  if(!modal) return;
  modal.style.display = (modal.style.display === 'flex') ? 'none' : 'flex';
}

/* ===== 強制關閉 Modal ===== */
function closeLoginModal(){
  const modal = document.getElementById('loginModal');
  if(modal) modal.style.display = 'none';
}

/* ===== 登入 / 註冊表單初始化 ===== */
function initAuthForms(){
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');

  // 登入
  if(loginForm){
    loginForm.addEventListener('submit', function(e){
      e.preventDefault();

      const email = document.getElementById('loginEmail').value;

      currentUser = {
        name: email,
        email
      };

      updateUserNav();
      closeLoginModal();
    });
  }

  // 註冊
  if(registerForm){
    registerForm.addEventListener('submit', function(e){
      e.preventDefault();

      const name = document.getElementById('regName').value;

      currentUser = {
        name,
        email: 'registered'
      };

      updateUserNav();
      closeLoginModal();
    });
  }
}

/* ===== 登入 / 註冊畫面切換 ===== */
function switchForm(type){
  const loginSection = document.getElementById('loginSection');
  const registerSection = document.getElementById('registerSection');
  if(!loginSection || !registerSection) return;

  if(type === 'register'){
    loginSection.style.display = 'none';
    registerSection.style.display = 'block';
  } else {
    registerSection.style.display = 'none';
    loginSection.style.display = 'block';
  }
}

/* ===== 更新 Navbar ===== */
function updateUserNav(){
  const nav = document.getElementById('user-nav');
  if(!nav) return;

  if(currentUser){
    localStorage.setItem('ootd_user', JSON.stringify(currentUser));
    nav.innerHTML = `
      <span>歡迎，${currentUser.name}！</span>
      <button onclick="logoutUser()" 
        style="border:none;background:none;color:#000;font-size:12px;cursor:pointer;">
        登出
      </button>
    `;
  } else {
    localStorage.removeItem('ootd_user');
    nav.innerHTML = `<a href="javascript:void(0)" onclick="toggleLogin()">會員登入</a>`;
  }
}

/* ===== 登出（✔ 同時清空購物車） ===== */
function logoutUser(){
  currentUser = null;

  // 🔥 清空購物車
  localStorage.removeItem('ootd_cart');
  cartItems = [];
  updateCartUI();

  updateUserNav();
}

/* ===== 初始化 ===== */
document.addEventListener('DOMContentLoaded', () => {
  const savedUser = localStorage.getItem('ootd_user');
  if(savedUser){
    currentUser = JSON.parse(savedUser);
    updateUserNav();
  }
  initAuthForms();
});

/* ========== 取得購物車資料 ========== */
const checkoutCart = JSON.parse(localStorage.getItem('ootd_cart')) || [];
const SHIPPING_FEE = 80;

/* ========== 渲染結帳右側清單 ========== */
function renderCheckoutSummary() {
    const list = document.getElementById('checkoutItemsList');
    const cartCountText = document.getElementById('cartCountText');
    const subtotalEl = document.getElementById('subtotal');
    const shippingFeeEl = document.getElementById('shippingFeeText');
    const finalTotalEl = document.getElementById('finalTotal');

    if (!list) return;

    if (checkoutCart.length === 0) {
        list.innerHTML = '<p style="text-align:center;color:#888;margin-top:20px;">購物車是空的</p>';
        cartCountText.innerText = '0';
        subtotalEl.innerText = 'NT$ 0';
        finalTotalEl.innerText = 'NT$ 0';
        return;
    }

    let subtotal = 0;
    list.innerHTML = checkoutCart.map(item => {
        const itemTotal = item.price * item.qty;
        subtotal += itemTotal;
        return `
        <div class="checkout-item" style="display:flex; gap:10px; margin-bottom:15px; border-bottom:1px solid #eee; padding-bottom:10px;">
            <img src="${item.img}" style="width:60px;height:80px;object-fit:cover;">
            <div style="flex:1;">
                <p style="font-size:13px;margin:0;font-weight:600;">${item.name}</p>
                <p style="font-size:11px;color:#888;margin:2px 0;">${item.color} / ${item.size}</p>
                <p style="font-size:12px;color:#333;margin:0;">NT$ ${item.price.toLocaleString()} x ${item.qty}</p>
            </div>
        </div>`;
    }).join('');

    cartCountText.innerText = checkoutCart.reduce((s,i)=>s+i.qty,0);
    subtotalEl.innerText = `NT$ ${subtotal.toLocaleString()}`;
    shippingFeeEl.innerText = `NT$ ${SHIPPING_FEE}`;
    finalTotalEl.innerText = `NT$ ${(subtotal + SHIPPING_FEE).toLocaleString()}`;

    // 同步左側付款區塊
    const finalDisplay = document.getElementById('finalTotalDisplay');
    if(finalDisplay) finalDisplay.innerText = finalTotalEl.innerText;
}

/* ========== 自動填充顧客資料 ========== */
function autoFillCheckout() {
    if(!currentUser) return; // 直接使用全域變數
    const nameInput = document.getElementById('checkoutName');
    const emailInput = document.getElementById('checkoutEmail');

    if(nameInput) nameInput.value = currentUser.name || '';
    if(emailInput) emailInput.value = currentUser.email || '';
    
    copyCustomerInfo(); // 同步到收件人
}

/* ========== 同步收件人資料 ========== */
document.getElementById('checkoutName')?.addEventListener('input', () => {
    if(document.getElementById('sameAsCustomer').checked){
        copyCustomerInfo();
    }
});
document.getElementById('checkoutPhone')?.addEventListener('input', () => {
    if(document.getElementById('sameAsCustomer').checked){
        copyCustomerInfo();
    }
});

/* ========== 提交訂單示範 ========== */
function submitOrder() {
    const name = document.getElementById('checkoutName').value.trim();
    const email = document.getElementById('checkoutEmail').value.trim();
    const phone = document.getElementById('checkoutPhone').value.trim();
    const receiverName = document.getElementById('receiverName').value.trim();
    const receiverPhone = document.getElementById('receiverPhone').value.trim();
    const address = document.getElementById('shipAddress').value.trim();

    // 取得付款方式
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value || '轉帳';

    if(!name || !email || !phone || !receiverName || !receiverPhone || !address) {
        alert('請完整填寫顧客與收件人資料以及送貨地址');
        return;
    }

    if(checkoutCart.length === 0){
        alert('購物車為空，無法提交訂單');
        return;
    }

    const order = {
        customer: {name,email,phone},
        receiver: {name:receiverName, phone:receiverPhone, address},
        items: checkoutCart,
        shippingFee: SHIPPING_FEE,
        total: checkoutCart.reduce((s,i)=>s+i.price*i.qty,0)+SHIPPING_FEE,
        paymentMethod: paymentMethod,
        shippingMethod: '7-11 取貨付款',
        createdAt: new Date().toISOString()
    };

    console.log('訂單已提交', order);
    alert(`訂單提交成功！付款方式：${paymentMethod}`);

    // 清空購物車
    localStorage.removeItem('ootd_cart');
    checkoutCart.length = 0;
    renderCheckoutSummary();
}


let currentSort = 'default';

/* ==========================================
   商品列表：搜尋 / 分類 / 品牌 / 排序（統一管理）
   ========================================== */

/* ===== 狀態（全域，只負責「記住目前條件」） ===== */
let currentCategory = 'all';
let currentBrand = 'all';
let currentKeyword = '';

/* ===== 主渲染函式（唯一入口） ===== */
function renderProductsCombined() {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  let list = [...products];

  /* 分類過濾 */
  if (currentCategory !== 'all') {
    list = list.filter(p => p.category === currentCategory);
  }

  /* 品牌過濾 */
  if (currentBrand !== 'all') {
    list = list.filter(p => p.brand === currentBrand);
  }

  /* 搜尋過濾 */
  if (currentKeyword) {
    const k = currentKeyword.toLowerCase();
    list = list.filter(p =>
      p.brand.toLowerCase().includes(k) ||
      p.category.toLowerCase().includes(k) ||
      p.name.toLowerCase().includes(k)
    );
  }

  /* 排序 */
  const sort = document.getElementById('sortSelect')?.value || 'default';
  list.sort((a, b) => {
    if (sort === 'priceAsc') return a.price - b.price;
    if (sort === 'priceDesc') return b.price - a.price;
    if (sort === 'newest') return products.indexOf(b) - products.indexOf(a);
    return 0;
  });

  /* 渲染畫面 */
  grid.innerHTML = list.map(p => `
    <article class="product-card" onclick="openProductDetail('${p.id}')">
      <div class="product-image">
        <img src="${p.images[0].src || p.images[0]}" alt="${p.name}">
        <button class="add-hint">查看細節</button>
      </div>
      <div class="product-info">
        <p style="font-size:11px;color:#999;">${highlightText(p.brand)}</p>
        <p style="font-size:13px;">${highlightText(p.name)}</p>
        <p style="font-size:12px;">NT$ ${p.price.toLocaleString()}</p>
      </div>
    </article>
  `).join('');
}

/* ===== 搜尋 ===== */
function searchProducts() {
  currentKeyword = document.getElementById('searchInput').value.trim();
  renderProductsCombined();
}

/* ===== 高亮搜尋字 ===== */
function highlightText(text) {
  if (!currentKeyword) return text;
  const regex = new RegExp(`(${currentKeyword})`, 'gi');
  return text.replace(regex, '<span class="highlight">$1</span>');
}

/* ===== 側邊欄分類 / 品牌 ===== */
function initProductFilters() {
  document.querySelectorAll('[data-filter]').forEach(item => {
    item.addEventListener('click', () => {
      const value = item.dataset.filter;

      if (['all','tops','bottoms','shoes','hats','acc'].includes(value)) {
        currentCategory = value;
        currentBrand = 'all';
      } else {
        currentBrand = value;
        currentCategory = 'all';
      }

      setActiveFilter(item);
      renderProductsCombined();
    });
  });
}

/* ===== active 樣式 ===== */
function setActiveFilter(activeItem) {
  document.querySelectorAll('.filter-sidebar li')
    .forEach(li => li.classList.remove('active'));
  activeItem.classList.add('active');
}

/* ===== 初始化 ===== */
document.addEventListener('DOMContentLoaded', () => {
  initProductFilters();
  renderProductsCombined();
});
