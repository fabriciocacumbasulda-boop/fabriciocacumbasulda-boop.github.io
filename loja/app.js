const WA="244973766025";
const defaults=[
{id:1,category:"Documentação",name:"Currículo profissional",en:"Professional CV",desc:"Elaboração e formatação de currículo profissional.",price:5000},
{id:2,category:"Documentação",name:"Carta de apresentação",en:"Cover letter",desc:"Carta de apresentação adaptada à candidatura.",price:3500},
{id:3,category:"Documentação",name:"Formatação de documento",en:"Document formatting",desc:"Formatação e organização de documentos.",price:5000},
{id:4,category:"Documentação",name:"Relatório",en:"Report",desc:"Preparação de relatórios. Valor inicial; depende da extensão.",price:10000,from:true},
{id:5,category:"Documentação",name:"Pacote Candidatura",en:"Job application package",desc:"Currículo profissional + carta de apresentação.",price:7500},
{id:6,category:"Documentação",name:"Pacote Apoio Documental",en:"Document support package",desc:"Até 3 documentos simples.",price:12500},
{id:7,category:"Comunicação",name:"Apresentação até 12 slides",en:"Presentation up to 12 slides",desc:"Apresentação profissional com estrutura e design.",price:12000},
{id:8,category:"Comunicação",name:"Apresentação até 20 slides",en:"Presentation up to 20 slides",desc:"Apresentação profissional com até 20 slides.",price:20000},
{id:9,category:"Comunicação",name:"Perfil corporativo",en:"Company profile",desc:"Documento institucional para apresentar a empresa.",price:25000},
{id:10,category:"Comunicação",name:"Pacote Comunicação Essencial",en:"Essential communication package",desc:"Apresentação até 12 slides + capa personalizada.",price:15000},
{id:11,category:"Comunicação",name:"Pacote Institucional",en:"Corporate package",desc:"Perfil corporativo + apresentação até 12 slides.",price:32000},
{id:12,category:"Soluções Digitais",name:"Presença Online",en:"Online Presence",desc:"Website de uma página, apresentação do negócio, serviços e contactos.",price:50000},
{id:13,category:"Soluções Digitais",name:"Website Institucional",en:"Institutional Website",desc:"Website de 3 a 5 páginas, serviços, contactos e adaptação móvel.",price:100000}
];
let products=JSON.parse(localStorage.getItem("fcProducts")||"null")||defaults;
let cart=JSON.parse(sessionStorage.getItem("fcCart")||"[]"),category="Todos",lang="pt";
const $=s=>document.querySelector(s),money=n=>new Intl.NumberFormat("pt-AO").format(n)+" Kz";
function saveProducts(){localStorage.setItem("fcProducts",JSON.stringify(products))}
function renderFilters(){let cats=["Todos",...new Set(products.map(p=>p.category))];$("#filters").innerHTML=cats.map(c=>`<button class="filter ${c===category?"active":""}" data-cat="${c}">${c}</button>`).join("");document.querySelectorAll(".filter").forEach(b=>b.onclick=()=>{category=b.dataset.cat;renderFilters();renderProducts()})}
function renderProducts(){let q=$("#search").value.toLowerCase();let list=products.filter(p=>(category==="Todos"||p.category===category)&&(`${p.name} ${p.en} ${p.desc} ${p.category}`).toLowerCase().includes(q));$("#productGrid").innerHTML=list.map(p=>`<article class="product"><div class="tag">${p.category}</div><h3>${lang==="pt"?p.name:(p.en||p.name)}</h3><p>${p.desc}</p><div class="product-bottom"><div class="price">${p.from?"Desde ":""}${money(p.price)}<small>${lang==="pt"?"Preço de referência":"Indicative price"}</small></div><button class="add" data-add="${p.id}">+ ${lang==="pt"?"Adicionar":"Add"}</button></div></article>`).join("")||"<p>Não foram encontrados serviços.</p>";document.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>add(+b.dataset.add))}
function add(id){let line=cart.find(x=>x.id===id);line?line.qty++:cart.push({id,qty:1});saveCart();openCart()}
function saveCart(){sessionStorage.setItem("fcCart",JSON.stringify(cart));$("#cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);renderCart()}
function renderCart(){let rows=cart.map(x=>({...x,p:products.find(p=>p.id===x.id)})).filter(x=>x.p);$("#cartItems").innerHTML=rows.length?rows.map(x=>`<div class="cart-line"><div><b>${x.p.name}</b><small>${money(x.p.price)} × ${x.qty}</small></div><div class="qty"><button data-dec="${x.id}">−</button><span>${x.qty}</span><button data-inc="${x.id}">+</button></div></div>`).join(""):`<p class="tiny">${lang==="pt"?"Ainda não adicionou serviços ao pedido.":"No services added yet."}</p>`;let total=rows.reduce((s,x)=>s+x.p.price*x.qty,0);$("#cartTotal").textContent=money(total);document.querySelectorAll("[data-dec]").forEach(b=>b.onclick=()=>change(+b.dataset.dec,-1));document.querySelectorAll("[data-inc]").forEach(b=>b.onclick=()=>change(+b.dataset.inc,1))}
function change(id,d){let x=cart.find(x=>x.id===id);if(x){x.qty+=d;if(x.qty<1)cart=cart.filter(y=>y.id!==id)}saveCart()}
function openCart(){$("#cartDrawer").classList.add("open");$("#backdrop").classList.add("show")}function closeCart(){$("#cartDrawer").classList.remove("open");$("#backdrop").classList.remove("show")}
$("#openCart").onclick=openCart;$("#closeCart").onclick=closeCart;$("#backdrop").onclick=closeCart;$("#search").oninput=renderProducts;
$("#checkoutBtn").onclick=()=>{if(!cart.length)return alert("Adicione pelo menos um serviço.");closeCart();$("#checkoutModal").classList.add("show")};
$("#closeCheckout").onclick=()=>$("#checkoutModal").classList.remove("show");
$("#orderForm").onsubmit=e=>{e.preventDefault();let fd=new FormData(e.target),lines=cart.map(x=>{let p=products.find(p=>p.id===x.id);return `${p.name} x${x.qty} — ${money(p.price*x.qty)}`}).join("\n");let total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);let msg=`PEDIDO — FC ONLINE STORE\nNome: ${fd.get("name")}\nEmail: ${fd.get("email")}\nTelefone: ${fd.get("phone")}\nEmpresa: ${fd.get("company")||"Não indicado"}\nServiços:\n${lines}\nTotal indicativo: ${money(total)}\nDetalhes: ${fd.get("details")||"A combinar"}\nPreferência de pagamento: ${fd.get("payment")}\n\nSolicito confirmação do orçamento, prazo e condições.`;window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`,"_blank");};
$("#langBtn").onclick=()=>{lang=lang==="pt"?"en":"pt";$("#langBtn").textContent=lang==="pt"?"EN":"PT";document.documentElement.lang=lang;document.querySelectorAll("[data-pt][data-en]").forEach(el=>el.textContent=el.dataset[lang]);$("#search").placeholder=lang==="pt"?"Pesquisar serviço...":"Search services...";$("#openCart").childNodes[0].textContent=lang==="pt"?"Carrinho ":"Cart ";renderProducts();renderFilters();renderCart()};
$("#menuBtn").onclick=()=>document.querySelector(".site-header nav").classList.toggle("open");
$("#year").textContent=new Date().getFullYear();renderFilters();renderProducts();saveCart();