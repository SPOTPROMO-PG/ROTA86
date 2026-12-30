'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"flutter_bootstrap.js": "eb0c987304e29a436e387f5034dc7711",
"assets/NOTICES": "195242a852fe70ee6c3bf550f93e4b67",
"assets/packages/lucide_icons_flutter/assets/build_font/LucideVariable-w100.ttf": "42495f76f814ab1c76ac7eb2e149afe6",
"assets/packages/lucide_icons_flutter/assets/build_font/LucideVariable-w500.ttf": "ec4f5028aec63b457b155c2ea6a012b4",
"assets/packages/lucide_icons_flutter/assets/build_font/LucideVariable-w300.ttf": "ef74e4c492e6fd45b28800d758c0bc2a",
"assets/packages/lucide_icons_flutter/assets/build_font/LucideVariable-w600.ttf": "e11e5059c6b369aec3361ce00023db97",
"assets/packages/lucide_icons_flutter/assets/build_font/LucideVariable-w200.ttf": "24a45400591f7901275a083ea7db840d",
"assets/packages/lucide_icons_flutter/assets/build_font/LucideVariable-w400.ttf": "633fccedf9ad6b62f107cd68f54e7774",
"assets/packages/lucide_icons_flutter/assets/lucide.ttf": "6d0c783b9b1d48a6d31b3689435ea38a",
"assets/packages/spot_visual/fontes/Montserrat-800.ttf": "171fa2772645ee97739d3d2143cdefcd",
"assets/packages/spot_visual/fontes/Roboto-500.ttf": "987991d07a628705b3ec404c6641c992",
"assets/packages/spot_visual/fontes/Roboto-700.ttf": "3338a205f8d26019661a2656308f8b8f",
"assets/packages/spot_visual/fontes/Roboto-400.ttf": "dd44e0fc642bcee526f88d872435dcbb",
"assets/packages/spot_visual/fontes/Montserrat-700.ttf": "cf3a2eaec658aed131fe6a8cc3cb19ca",
"assets/AssetManifest.bin": "bc736214d97b51d301beec15c3dcd146",
"assets/assets/aprender.json": "e49184f8fe3848d32168a029fe0877c8",
"assets/assets/kbd/tampax-bandeja-ponto-natural.jpg": "377bc6282a2aaae9d64ff678c23ff26c",
"assets/assets/kbd/pampers-vale-night-ponto-extra.jpg": "4423cbdb9fbe9070996dba017a1e4c0b",
"assets/assets/kbd/m_downy-ponto-extra-brisas-verao.jpg": "189963f8205c821df8837a53b2352071",
"assets/assets/kbd/oral-b-2-pontos-escovas.jpg": "3238084357256ec5c325b98f7398a247",
"assets/assets/kbd/m_gillette-sistemas-ganchos.jpg": "ef4a540e6a2a5cb97b555a1f939598a6",
"assets/assets/kbd/oral-b-branqueamento-60.jpg": "3ccbb495656851fb2a3a55c72a0e4657",
"assets/assets/kbd/m_always-70-suave.jpg": "2ca5f813f992fed08ea1afb80093938c",
"assets/assets/kbd/gillette-3-pontos-mach3-presto3.jpg": "ed42405289f498175185c1bdc5180ffc",
"assets/assets/kbd/m_pampers-pants-premium-sul.jpg": "ef06063a568914afc10db4a0cabca97b",
"assets/assets/kbd/downy-bloco-colorido-40.jpg": "58bfae27815a7a8f3c9b2b7006644bf4",
"assets/assets/kbd/pampers-ponto-extra-tamanhos-grandes.jpg": "d4d5b323f337f5d4b7b492ac85056ca1",
"assets/assets/kbd/m_oral-b-branqueamento-60.jpg": "09b29f879f3d72339a84db1be8454bdf",
"assets/assets/kbd/downy-bloco-azul-50.jpg": "a9576311421b7f199911d13e15890280",
"assets/assets/kbd/pampers-pants-sp.jpg": "a8294cab82debdc62356fb84d803276d",
"assets/assets/kbd/m_downy-bloco-azul-50.jpg": "27aa9130cc7e1562c4cf7c1036ca1705",
"assets/assets/kbd/m_downy-bloco-colorido-40.jpg": "7f01f5bb59c07c38f56ba2ad15f67980",
"assets/assets/kbd/m_oral-b-layout-bipe.jpg": "3e96ffc677ffaedd693bac6141036d7f",
"assets/assets/kbd/venus-3-pontos.jpg": "3113935a2205ec94694cb52696ba7de2",
"assets/assets/kbd/m_pantene-finalizadores-6-frentes.jpg": "0fde460e5344c44ac3fd5c4126172dbe",
"assets/assets/kbd/pampers-pants-premium-sul.jpg": "9d7e60a982c5ca8099b22beabab79095",
"assets/assets/kbd/pantene-finalizadores-2-pontos.jpg": "f8426d45fa6b1fe95be0f66348c215cd",
"assets/assets/kbd/m_pantene-finalizadores-8-frentes.jpg": "445509f8d6a5e76549183f0bd30cb177",
"assets/assets/kbd/m_pampers-pants-sp.jpg": "99cbe45bceecdc45f0ebf163102db11f",
"assets/assets/kbd/m_pampers-ponto-extra-tamanhos-grandes.jpg": "803d16c7992439d84c2f2ae3f02b4618",
"assets/assets/kbd/pantene-finalizadores-6-frentes.jpg": "90ebe1fe297226b47956e87ce33db9d1",
"assets/assets/kbd/m_pantene-finalizadores-2-pontos.jpg": "d9d8e4594861eda213efd4ac80e215ae",
"assets/assets/kbd/m_pantene-bond-repair-20.jpg": "be7bf0d124e8b8b49a12b03082274b78",
"assets/assets/kbd/pantene-finalizadores-8-frentes.jpg": "53fc58ecee07f4e32f5730440c2cee9f",
"assets/assets/kbd/m_gillette-2-pontos-mach3-presto3.jpg": "ce11bc592c6647569ac46111d6860bf0",
"assets/assets/kbd/gillette-2-pontos-mach3-presto3.jpg": "cdf6f3f49a741f8af757278e1916880d",
"assets/assets/kbd/m_gillette-3-pontos-mach3-presto3.jpg": "c436dff4a84cff0b4afa51c8369ac699",
"assets/assets/kbd/downy-ponto-extra-brisas-verao.jpg": "b4248e09cb38539b9db092a8ca17a8c2",
"assets/assets/kbd/m_tampax-bandeja-ponto-natural.jpg": "1ef8e130202a8f5d69fc2bcd08e98b0f",
"assets/assets/kbd/m_oral-b-2-pontos-escovas.jpg": "2f35e9c58b35dadff8630cb6bfe56bb7",
"assets/assets/kbd/m_venus-pele-sensivel-checkout.jpg": "2d18b114bdfe5edd8a226c29877d683d",
"assets/assets/kbd/secret-15-frentes-3-bandejas.jpg": "44a530353f130d6aaf455c421ec9ccee",
"assets/assets/kbd/venus-pele-sensivel-checkout.jpg": "52ce53baf444dab26f49acdc1f41ef0e",
"assets/assets/kbd/m_secret-10-frentes-2-bandejas.jpg": "bf0c8060aadf9761cb43134d1990337d",
"assets/assets/kbd/secret-10-frentes-2-bandejas.jpg": "5559fdb831ba184a2955d26654719a97",
"assets/assets/kbd/m_venus-3-pontos.jpg": "9999e68c57f4b32c20343d9ae30f34e9",
"assets/assets/kbd/m_gillette-carga-mach3-c8-2-ganchos.jpg": "87b5d56fbfea9ce56a52b88860815717",
"assets/assets/kbd/m_secret-15-frentes-3-bandejas.jpg": "8939c66b5e425434d05359865f9d0e12",
"assets/assets/kbd/pantene-bond-repair-20.jpg": "938f3d60510543bb72423c1e29cc0976",
"assets/assets/kbd/always-70-suave.jpg": "f7d434a16437825b1333a898c6e4ac99",
"assets/assets/kbd/m_pampers-vale-night-gondola.jpg": "93d4ffb5d4ca2bc16508c7e4492b6603",
"assets/assets/kbd/gillette-carga-mach3-c8-2-ganchos.jpg": "6d18bfb0e10976552f0d4749aa64d24b",
"assets/assets/kbd/m_pampers-vale-night-ponto-extra.jpg": "02f88f322b8da63cfd347056a1da0e82",
"assets/assets/kbd/gillette-sistemas-ganchos.jpg": "046890d8189dd71035138afc3515ffba",
"assets/assets/kbd/pampers-vale-night-gondola.jpg": "de819e553751bd056bcfa0d16adf76f0",
"assets/assets/kbd/oral-b-layout-bipe.jpg": "c2f50db4840d7029947813938a51eca8",
"assets/assets/previa.json": "0dc80dc732065699c5237830c0b923d2",
"assets/FontManifest.json": "e267184b359108243b91b14e56925df3",
"assets/AssetManifest.json": "736032920713da20cfa1eb0f4180fcbb",
"assets/fonts/MaterialIcons-Regular.otf": "c0ad29d56cfe3890223c02da3c6e0448",
"assets/AssetManifest.bin.json": "18ed828e45cc36ce0ac54dbe881b4541",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"index.html": "c359cdf7209137812ac27a2ac2aa23b0",
"/": "c359cdf7209137812ac27a2ac2aa23b0",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"main.dart.js": "253bc02eb1deab22f4e82abbce016371",
"manifest.json": "f329be21674b1abd5ceba85b3ab32dfe",
"version.json": "290e93f866c5f6f7f08db022fe95b674",
"icones/icone-512.png": "bd593832ced6af203a8df50a650d8a19",
"icones/icone-192.png": "dcf46716759c199180477475a5619165"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
