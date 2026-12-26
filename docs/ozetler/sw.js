const CACHE = 'yks-ozetler-v4-2';
const CORE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./fonts/inter-400.woff2",
  "./fonts/inter-500.woff2",
  "./fonts/inter-600.woff2",
  "./fonts/inter-700.woff2",
  "./fonts/literata-400.woff2",
  "./fonts/literata-500.woff2",
  "./fonts/literata-600.woff2",
  "./fonts/literata-700.woff2",
  "./data/atlas_media.js",
  "./data/ayt_bio.js",
  "./data/ayt_ea_sozel.js",
  "./data/ayt_mat_geo.js",
  "./data/ayt_phy_chem.js",
  "./data/cikmis_2020_2026.js",
  "./data/tyt_fen.js",
  "./data/tyt_mat_tr_sos.js"
];
const IMAGES = [
  "./images/bio_alveolus.webp",
  "./images/bio_animal_cell.webp",
  "./images/bio_brain.webp",
  "./images/bio_digestion.webp",
  "./images/bio_dna_protein.webp",
  "./images/bio_ear.webp",
  "./images/bio_ecology_pyramid.webp",
  "./images/bio_endocrine.webp",
  "./images/bio_eye.webp",
  "./images/bio_eye_3d.webp",
  "./images/bio_heart_3d.webp",
  "./images/bio_heart_tr.webp",
  "./images/bio_kidney.webp",
  "./images/bio_meiosis.webp",
  "./images/bio_membrane.webp",
  "./images/bio_menstrual.webp",
  "./images/bio_mitochondria.webp",
  "./images/bio_mitosis.webp",
  "./images/bio_muscle.webp",
  "./images/bio_nephron.webp",
  "./images/bio_neuron.webp",
  "./images/bio_photosynthesis.webp",
  "./images/bio_plant_cell.webp",
  "./images/bio_respiration.webp",
  "./images/bio_stoma.webp",
  "./images/bio_synapse.webp",
  "./images/chem_bonds_phase.webp",
  "./images/chem_enthalpy_kinetics.webp",
  "./images/chem_galvanic.webp",
  "./images/chem_organic_map.webp",
  "./images/chem_periodic.webp",
  "./images/chem_vsepr_hybrid.webp",
  "./images/cog_earth.webp",
  "./images/cog_isohips_rain_pyramids.webp",
  "./images/cog_turkey_map_projects.webp",
  "./images/geo_analytic_circle_transform.webp",
  "./images/geo_analytic_line.webp",
  "./images/geo_bisector_median.webp",
  "./images/geo_circle_angles.webp",
  "./images/geo_quadrilaterals.webp",
  "./images/geo_similarity_area.webp",
  "./images/geo_solids.webp",
  "./images/geo_triangles_angles.webp",
  "./images/math_integral_area.webp",
  "./images/math_limit_derivative.webp",
  "./images/math_log_exp_graphs.webp",
  "./images/math_parabola_inequality.webp",
  "./images/math_unit_circle_trig.webp",
  "./images/phy_circuits_mirrors.webp",
  "./images/phy_em_circular_shm.webp",
  "./images/phy_lens.webp",
  "./images/phy_motion_graphs.webp",
  "./images/phy_pressure_buoyancy.webp",
  "./images/phy_projectile.webp",
  "./images/phy_torque_machines.webp",
  "./images/phy_waves_modern.webp"
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then(async (cache) => {
      await cache.addAll(CORE);
      // Warm images in small batches so install never stalls
      for (let i = 0; i < IMAGES.length; i += 8) {
        await Promise.all(IMAGES.slice(i, i + 8).map(u => cache.add(u).catch(() => {})));
      }
    })
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;
      return fetch(e.request).then(res => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
