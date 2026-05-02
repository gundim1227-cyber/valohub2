/* ============================================================
   WEAPONS.JS — Grid de armas, detalhes e favoritas
   ============================================================ */

function buildWeapons() {
  var cats = {
    All:'wgAll', rifle:'wgRifle', smg:'wgSmg',
    shotgun:'wgShotgun', sniper:'wgSniper', pistol:'wgPistol', heavy:'wgHeavy'
  };
  Object.keys(cats).forEach(function (k) {
    var el   = document.getElementById(cats[k]); if (!el) return;
    var list = k === 'All' ? WEAPONS : WEAPONS.filter(function (w) { return w.cat === k; });
    el.innerHTML = list.map(function (w) {
      return '<div class="wcard" onclick="openWeaponDetail(\'' + w.name + '\')">' +
        '<div class="wcard-emoji">' + w.emoji + '</div>' +
        '<div class="wcard-name">'  + w.name  + '</div>' +
        '<div class="wcard-type">'  + w.type  + ' • C$' + w.price + '</div>' +
      '</div>';
    }).join('');
  });
}

function openWeaponDetail(name) {
  var w = WEAPONS.find(function (x) { return x.name === name; }); if (!w) return;
  var rarityColor = {select:'#00d4aa', deluxe:'#6495ed', premium:'#ff4655', ultra:'#f5c518', exclusive:'#b464ff'};

  document.getElementById('weaponDetailTitle').textContent = w.emoji + ' ' + w.name;
  document.getElementById('weaponDetailBody').innerHTML =
    '<div class="weapon-detail-top">' +
      '<div class="weapon-big-emoji">' + w.emoji + '</div>' +
      '<div><div class="weapon-detail-name">' + w.name + '</div><div class="weapon-detail-type">' + w.type + '</div></div>' +
    '</div>' +
    '<div class="weapon-stats-grid">' +
      '<div class="weapon-stat-item"><div class="weapon-stat-label">Preço</div><div class="weapon-stat-value">C$' + w.price + '</div></div>' +
      '<div class="weapon-stat-item"><div class="weapon-stat-label">Dano</div><div class="weapon-stat-value">' + w.damage + '</div></div>' +
      '<div class="weapon-stat-item"><div class="weapon-stat-label">Cadência</div><div class="weapon-stat-value">' + w.fireRate + '/s</div></div>' +
      '<div class="weapon-stat-item"><div class="weapon-stat-label">Carregador</div><div class="weapon-stat-value">' + w.magazine + '</div></div>' +
    '</div>' +
    '<div class="skins-title">Skins Disponíveis</div>' +
    w.skins.map(function (s) {
      var color = rarityColor[s.rarity] || '#00d4aa';
      return '<div class="skin-item">' +
        '<div class="skin-rarity-dot" style="background:' + color + '"></div>' +
        '<div class="skin-name">' + s.name + '</div>' +
        '<span class="skin-rarity-label r-' + s.rarity + '">' + s.rarity + '</span>' +
      '</div>';
    }).join('');
  openModal('modalWeaponDetail');
}

// ── ARMAS FAVORITAS ───────────────────────────────────────
function buildFavWeaponsSlots() {
  var el = document.getElementById('favWeaponsSlots'); if (!el) return;
  el.innerHTML = favWeapons.map(function (w, i) {
    if (w) return '<div class="fav-slot filled" onclick="openPickWeapon(' + i + ')">' +
      '<div class="fav-slot-emoji">🔫</div>' +
      '<div class="fav-slot-name">' + w + '</div>' +
      '<div style="font-size:.7rem;color:var(--muted);margin-top:4px">Trocar</div>' +
    '</div>';
    return '<div class="fav-slot" onclick="openPickWeapon(' + i + ')">' +
      '<div class="fav-slot-plus">+</div>' +
      '<div class="fav-slot-name">Adicionar arma</div>' +
    '</div>';
  }).join('');
}

function openPickWeapon(slot) {
  pickingSlot = slot;
  var grid = document.getElementById('weaponPickGrid');
  grid.innerHTML = WEAPONS.map(function (w) {
    return '<div class="wcard" onclick="pickWeapon(\'' + w.name + '\')">' +
      '<div class="wcard-emoji">' + w.emoji + '</div>' +
      '<div class="wcard-name">'  + w.name  + '</div>' +
      '<div class="wcard-type">'  + w.type  + '</div>' +
    '</div>';
  }).join('');
  openModal('modalPickWeapon');
}

function pickWeapon(name) {
  if (pickingSlot === null) return;
  favWeapons[pickingSlot] = name;
  localStorage.setItem('vh_favweapons', JSON.stringify(favWeapons));
  closeModal('modalPickWeapon');
  buildFavWeaponsSlots();
  showToast('✅ Arma favorita salva!');
}
