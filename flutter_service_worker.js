'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".git/COMMIT_EDITMSG": "5ab6fb8bc4e43974c6e06df8c90d3848",
".git/config": "cd11033f2eb2320904c2a2a7955a9a0a",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/HEAD": "cf7dd3ce51958c5f13fece957cc417fb",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/commit-msg.sample": "579a3c1e12a1e74a98169175fb913012",
".git/hooks/fsmonitor-watchman.sample": "a0b2633a2c8e97501610bd3f73da66fc",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-commit.sample": "5029bfab85b1c39281aa9697379ea444",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/pre-rebase.sample": "56e45f2bcbc8226d2b4200f7c46371bf",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "2b5c047bdb474555e1787db32b2d2fc5",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/hooks/sendemail-validate.sample": "4d67df3a8d5c98cb8565c07e42be0b04",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/index": "c9b76942ec5fb3c1e389aaa64ea148f6",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "8e16544d3eea78d999ef77dd9a6809a3",
".git/logs/refs/heads/main": "693b46cd35cdcb1158487a5576d1cee7",
".git/logs/refs/remotes/origin/main": "6913f75e1fea2798c1b1c5f916f0f5a1",
".git/objects/08/27c17254fd3959af211aaf91a82d3b9a804c2f": "360dc8df65dabbf4e7f858711c46cc09",
".git/objects/09/0388c3db03d6807801d6ad9b90052145a9c698": "84dece9a3d25ddb166d38e0c17805afc",
".git/objects/0d/a81cec93a82a35bcf90eee10f3f4253f801ef7": "8cd652c9c022924b07e55bd4c62f70f0",
".git/objects/11/890fd6f5c991ca9f01da524dcb367ffc556d2d": "d4a15705aad9d0a2c3458c05a129056f",
".git/objects/13/5c19623fea2473c62ecafc475141bde214f4cc": "365ec6e9ab825d4572ba7f99d40e3d7e",
".git/objects/17/9b4dbb45c38357bf39fe4fe5a552238ef8bd76": "82c3f2b7c2b9d1b5747d938918ac5360",
".git/objects/18/f7ad4b8351cf90ea1ad337ebadd03f8e31c2c9": "d0be46d5b3b5b7e9d2c0d0700854c854",
".git/objects/1f/44fe05277966a67c146dab61de2376fbcedd68": "9990e66edc64595f9ea6acfcdb14f3e1",
".git/objects/22/20fc52c1c7d890c4be07b8cc545d10f8094443": "131ae88cac93fa9f5a793b91261b26cf",
".git/objects/2b/99a96fa5eaec3e47c3e7f5b3b5f61d119102e7": "02a1cf2397f154157dd3cf74e0081c4c",
".git/objects/30/8280b4b25f2e00b2347bd91c653d2bbcb6efd6": "3d13a22940a2302da0ec659a05f4d52f",
".git/objects/32/a3e7b55d0bf89d3523058a50926f94c37b8d3f": "f6a29b43fd135f89749f6dd0b0c59216",
".git/objects/3a/8cda5335b4b2a108123194b84df133bac91b23": "1636ee51263ed072c69e4e3b8d14f339",
".git/objects/46/4ab5882a2234c39b1a4dbad5feba0954478155": "2e52a767dc04391de7b4d0beb32e7fc4",
".git/objects/4f/c1f0483b2c53c82cc1e1ddf1b2c60c592655b8": "328d1237f60e911a47363fd9db770234",
".git/objects/51/03e757c71f2abfd2269054a790f775ec61ffa4": "d437b77e41df8fcc0c0e99f143adc093",
".git/objects/52/f8b31b23bc46dd877d01902394814c84debe81": "02d21ab5604112e0d2c137052bea2c74",
".git/objects/55/4db586d3789a8c5f8dc8a50863e1a473a9997a": "0ec3cddbb86871301b5d0fdfbcca683d",
".git/objects/68/43fddc6aef172d5576ecce56160b1c73bc0f85": "2a91c358adf65703ab820ee54e7aff37",
".git/objects/69/dd618354fa4dade8a26e0fd18f5e87dd079236": "8cc17911af57a5f6dc0b9ee255bb1a93",
".git/objects/6b/9862a1351012dc0f337c9ee5067ed3dbfbb439": "85896cd5fba127825eb58df13dfac82b",
".git/objects/6b/f01baa893719d6644c7583dbb5d7c4fe3954df": "3fe7aed05b9e499797b9860e38d95382",
".git/objects/6f/7661bc79baa113f478e9a717e0c4959a3f3d27": "985be3a6935e9d31febd5205a9e04c4e",
".git/objects/78/a37b6e5e9fdbe53a9416b42c0d6a757955c8c2": "70e3aa294bad93024177c7254f476d7e",
".git/objects/7c/3463b788d022128d17b29072564326f1fd8819": "37fee507a59e935fc85169a822943ba2",
".git/objects/80/81fe45348326ddee32b9d8fd18de8ff373164a": "6dbd2842015bbc6a085d7f9d9eb2f351",
".git/objects/83/60a8fe4f72f65c7beeb9a235a7efeb4ec6f8ad": "330fcea0ff994e63e8979136da486edc",
".git/objects/85/63aed2175379d2e75ec05ec0373a302730b6ad": "997f96db42b2dde7c208b10d023a5a8e",
".git/objects/85/b6dfe29618776849a6fba99df92d3ccead5359": "05267bc2e099cca74131538ab728b0d2",
".git/objects/88/cfd48dff1169879ba46840804b412fe02fefd6": "e42aaae6a4cbfbc9f6326f1fa9e3380c",
".git/objects/8a/aa46ac1ae21512746f852a42ba87e4165dfdd1": "1d8820d345e38b30de033aa4b5a23e7b",
".git/objects/8c/53cd069b56665407e5b04c6582091de0cdb0f4": "2bc4676ef33f504dcf0e639e2b35a03e",
".git/objects/8e/21753cdb204192a414b235db41da6a8446c8b4": "1e467e19cabb5d3d38b8fe200c37479e",
".git/objects/8f/e7af5a3e840b75b70e59c3ffda1b58e84a5a1c": "e3695ae5742d7e56a9c696f82745288d",
".git/objects/91/1a127297ecb6a38cf562e3b3bb2a940a12339f": "e331c35928df025a3ff86300cb744a42",
".git/objects/93/b363f37b4951e6c5b9e1932ed169c9928b1e90": "c8d74fb3083c0dc39be8cff78a1d4dd5",
".git/objects/9d/7b47c352a3b7c522c83133cf0c752e60dcfeb5": "d4ae8c01ad431e26b86f7e4ad7cde205",
".git/objects/9e/80e136865f2e5e3ef3b61a09f683940231543c": "c4e3f80e73ca6809b85c653316bd6df1",
".git/objects/a3/c743cab6ebd5c60c1adef36ef9f445ecaefd5c": "9910b78f6ff60f3d20e1c0e23f9b3853",
".git/objects/a4/9bb4c6bdd01e191afdff7b72020a78d68ac714": "f800ef4c82cd02db2843c268015f6d83",
".git/objects/a5/7f75aee92981dc9fe2dd0d406e2f217963ee43": "abe11fe10ef5107d862eaf6152e4b50b",
".git/objects/a7/3f4b23dde68ce5a05ce4c658ccd690c7f707ec": "ee275830276a88bac752feff80ed6470",
".git/objects/ac/4d26b1a74514a14904ef1a9bcfc25dcd0ce598": "01414e478ef5140bf8f684abf26d0cc5",
".git/objects/ad/b29ea1c884e24e944d2a5f28598265ebd6f692": "0c9462d1e428da62ca96bfea90b0e173",
".git/objects/ad/ced61befd6b9d30829511317b07b72e66918a1": "37e7fcca73f0b6930673b256fac467ae",
".git/objects/ae/7024620d7ecb130ee57520c30ad90348aa97d4": "a3a54ce9ded27420de89728943c63909",
".git/objects/b0/98807c9a4ad1538152aa940de01c79059be23f": "f35f06454f097379e83ac23253ab202f",
".git/objects/b7/49bfef07473333cf1dd31e9eed89862a5d52aa": "36b4020dca303986cad10924774fb5dc",
".git/objects/b9/2a0d854da9a8f73216c4a0ef07a0f0a44e4373": "f62d1eb7f51165e2a6d2ef1921f976f3",
".git/objects/b9/3e39bd49dfaf9e225bb598cd9644f833badd9a": "666b0d595ebbcc37f0c7b61220c18864",
".git/objects/ba/974ee1b12db6123f490be61208b90fc0533946": "27e2d2c57a2afe62685f60e70f45126a",
".git/objects/bb/7a42334084da20135289fdc719693da97e5ae0": "22f5485616a416ed72c8f32f2c41fd2a",
".git/objects/bf/6c93ef7dfb6eb6bfc6fbdd4f94a407b5c9c07c": "5b1c2b23c60558bb3959638164330358",
".git/objects/c2/c8a19b2669e84a2fc5b07653a3eccd76770297": "f07824e3e9b948c8f4c595658cf85e31",
".git/objects/c7/c575201c7e9d659d88579ef11250654aa4cbe1": "c89d6a2b3ae4c4fe2573d106a27d4307",
".git/objects/c8/3af99da428c63c1f82efdcd11c8d5297bddb04": "144ef6d9a8ff9a753d6e3b9573d5242f",
".git/objects/ca/5cc19960eba4b34e6067d0b80a4dc4da25b042": "614177242c0b072ec8de3c793231fa40",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/d6/9c56691fbdb0b7efa65097c7cc1edac12a6d3e": "868ce37a3a78b0606713733248a2f579",
".git/objects/d7/7cfefdbe249b8bf90ce8244ed8fc1732fe8f73": "9c0876641083076714600718b0dab097",
".git/objects/d9/5b1d3499b3b3d3989fa2a461151ba2abd92a07": "a072a09ac2efe43c8d49b7356317e52e",
".git/objects/db/a3c35b0e0f2c841dc3b7d62feef2244bc94b97": "9aa6772eaa46aa47e2cbd9e8afe23122",
".git/objects/e1/f77660beb681dd30a109ad8507495d0952e162": "67945d4edf8570a06dcc7401797f017e",
".git/objects/e9/94225c71c957162e2dcc06abe8295e482f93a2": "2eed33506ed70a5848a0b06f5b754f2c",
".git/objects/ea/e0398b7a7bb8cd1e76d80f5cb3dda2277544c7": "b02a30f25ce9420045372975dc14c535",
".git/objects/eb/9b4d76e525556d5d89141648c724331630325d": "37c0954235cbe27c4d93e74fe9a578ef",
".git/objects/f2/bc97f591b933eab75700ed5436e4623089d3f0": "322c21a15df6b9578367fb0f4d06de9c",
".git/objects/f2/c0c1e0294d461860f605e77dfcb5c7cd93f68f": "a5befd9705b806883ca6140a7a18c577",
".git/objects/f3/3e0726c3581f96c51f862cf61120af36599a32": "afcaefd94c5f13d3da610e0defa27e50",
".git/objects/f5/72b90ef57ee79b82dd846c6871359a7cb10404": "e68f5265f0bb82d792ff536dcb99d803",
".git/objects/f6/e6c75d6f1151eeb165a90f04b4d99effa41e83": "95ea83d65d44e4c524c6d51286406ac8",
".git/objects/fd/05cfbc927a4fedcbe4d6d4b62e2c1ed8918f26": "5675c69555d005a1a244cc8ba90a402c",
".git/refs/heads/main": "e3cceca180f6c312d0e2df271ddb36d0",
".git/refs/remotes/origin/main": "e3cceca180f6c312d0e2df271ddb36d0",
"assets/AssetManifest.bin": "693635b5258fe5f1cda720cf224f158c",
"assets/AssetManifest.bin.json": "69a99f98c8b1fb8111c5fb961769fcd8",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "425b613ce327ff502d85e67ef0f22801",
"assets/NOTICES": "119a5deeafbda234cf6ff5e94c78b5b9",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01",
"favicon.png": "5213810d462f39352b0e4ba0658bb834",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"flutter_bootstrap.js": "bc01f74c5fc3c73e2626d156426c35a5",
"icons/Icon-192.png": "5213810d462f39352b0e4ba0658bb834",
"icons/Icon-512.png": "5213810d462f39352b0e4ba0658bb834",
"icons/Icon-maskable-192.png": "5213810d462f39352b0e4ba0658bb834",
"icons/Icon-maskable-512.png": "5213810d462f39352b0e4ba0658bb834",
"index.html": "43b225e9ab5558dc684d5bca4e4f2466",
"/": "43b225e9ab5558dc684d5bca4e4f2466",
"main.dart.js": "fea7755acd2cb2e136241c5c2ad22380",
"manifest.json": "c2c059e9160cb88fc86fa4bd4557dd73",
"version.json": "b23e58536d76a3697e7420b58b7c5142"};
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
