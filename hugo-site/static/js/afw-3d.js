(function () {
  'use strict';

  var pending = {};
  var AFW = window.AFW3D = window.AFW3D || {};

  function load(src) {
    if (pending[src]) return pending[src];
    pending[src] = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error('Failed to load ' + src)); };
      document.head.appendChild(s);
    });
    return pending[src];
  }

  AFW.three = function () {
    return load('/js/vendor3d/afw-three.js').then(function () { return window.AFWThree; });
  };
  AFW.optimize = function () {
    return load('/js/vendor3d/afw-optimize.js').then(function () { return window.AFWOptimize; });
  };
  AFW.gif = function () {
    return load('/js/vendor3d/afw-gif.js').then(function () { return window.AFWGIF; });
  };

  var _gl = null;
  AFW.gl = function () {
    if (!_gl) {
      var c = document.createElement('canvas'); c.width = 1; c.height = 1;
      _gl = new window.AFWThree.THREE.WebGLRenderer({ canvas: c, antialias: false, powerPreference: 'low-power' });
    }
    return _gl;
  };

  AFW.bytes = function (n) {
    if (n < 1024) return n + ' B';
    if (n < 1048576) return (n / 1024).toFixed(1) + ' KB';
    return (n / 1048576).toFixed(2) + ' MB';
  };
  AFW.num = function (n) {
    return Number(n || 0).toLocaleString();
  };
  AFW.download = function (data, name, mime) {
    var blob = data instanceof Blob ? data : new Blob([data], { type: mime || 'application/octet-stream' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 15000);
  };
  AFW.read = function (file, as) {
    return new Promise(function (resolve, reject) {
      var fr = new FileReader();
      fr.onload = function () { resolve(fr.result); };
      fr.onerror = function () { reject(fr.error || new Error('read failed')); };
      if (as === 'text') fr.readAsText(file);
      else if (as === 'dataURL') fr.readAsDataURL(file);
      else fr.readAsArrayBuffer(file);
    });
  };
  AFW.ext = function (name) {
    var m = /\.([a-z0-9]+)$/i.exec(name || '');
    return m ? m[1].toLowerCase() : '';
  };

  AFW.loadModel = async function (file, opts) {
    opts = opts || {};
    var T = await AFW.three();
    var buf = await file.arrayBuffer();
    var e = AFW.ext(file.name);
    if (e === 'glb' || e === 'gltf') {
      var renderer = opts.renderer || (AFW.gl ? AFW.gl() : null);
      var loader = T.makeLoader({ renderer: renderer });
      var gltf = await loader.parseAsync(buf, '');
      return { scene: gltf.scene, animations: gltf.animations || [], gltf: gltf, buffer: buf, kind: e };
    }
    if (e === 'fbx') {
      var obj = new T.FBXLoader().parse(buf, '');
      return { scene: obj, animations: obj.animations || [], buffer: buf, kind: e };
    }
    if (e === 'obj') {
      var obj2 = new T.OBJLoader().parse(new TextDecoder().decode(buf));
      return { scene: obj2, animations: [], buffer: buf, kind: e };
    }
    var geom = null;
    if (e === 'stl') geom = new T.STLLoader().parse(buf);
    else if (e === 'ply') geom = new T.PLYLoader().parse(buf);
    if (geom) {
      if (!geom.getAttribute('normal')) geom.computeVertexNormals();
      var mesh = new T.THREE.Mesh(geom, new T.THREE.MeshStandardMaterial({ color: 0x9aa8b8, roughness: 0.65, metalness: 0.05 }));
      return { scene: mesh, animations: [], buffer: buf, kind: e };
    }
    throw new Error('Unsupported file type: ' + (e || 'unknown'));
  };

  AFW.setup = function (canvas, opts) {
    opts = opts || {};
    var T = window.AFWThree;
    var THREE = T.THREE;
    var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: !!opts.alpha, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = opts.exposure || 1;
    if (opts.alpha) renderer.setClearColor(0x000000, 0);

    var scene = new THREE.Scene();
    if (opts.background) scene.background = new THREE.Color(opts.background);
    var camera = new THREE.PerspectiveCamera(40, 1, 0.01, 5000);
    camera.position.set(2, 1.6, 3);

    var controls = new T.OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.autoRotate = !!opts.autoRotate;
    controls.autoRotateSpeed = 0.8;

    scene.add(new THREE.HemisphereLight(0xffffff, 0x2a3444, 1.4));
    var key = new THREE.DirectionalLight(0xffffff, 2.0);
    key.position.set(4, 6, 5);
    scene.add(key);
    var rim = new THREE.DirectionalLight(0x7fa8ff, 1.2);
    rim.position.set(-5, 3, -4);
    scene.add(rim);

    if (!opts.noEnv) {
      try {
        var pmrem = new THREE.PMREMGenerator(renderer);
        scene.environment = pmrem.fromScene(new T.RoomEnvironment(), 0.04).texture;
        pmrem.dispose();
      } catch (e) {}
    }

    function resize() {
      var w = canvas.clientWidth || 640, h = canvas.clientHeight || 380;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }

    function frame(obj, dir) {
      var box = new THREE.Box3().setFromObject(obj);
      if (box.isEmpty()) return;
      var size = box.getSize(new THREE.Vector3());
      var center = box.getCenter(new THREE.Vector3());
      var max = Math.max(size.x, size.y, size.z) || 1;
      var dist = max / (2 * Math.tan((camera.fov * Math.PI) / 360)) * 1.55;
      var d = dir ? dir.clone().normalize() : new THREE.Vector3(1, 0.72, 1).normalize();
      camera.position.copy(center).add(d.multiplyScalar(dist));
      camera.near = Math.max(0.001, dist / 200);
      camera.far = dist * 200;
      camera.updateProjectionMatrix();
      controls.target.copy(center);
      controls.update();
    }

    var raf = 0;
    function tick() {
      raf = requestAnimationFrame(tick);
      controls.update();
      if (opts.onTick) { try { opts.onTick(); } catch (e) {} }
      renderer.render(scene, camera);
    }
    function start() { if (!raf) tick(); }
    function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; }

    var ro = null;
    if (window.ResizeObserver) {
      ro = new ResizeObserver(resize);
      ro.observe(canvas);
    } else {
      window.addEventListener('resize', resize);
    }
    resize();

    return {
      THREE: THREE, renderer: renderer, scene: scene, camera: camera, controls: controls,
      frame: frame, start: start, stop: stop, resize: resize,
      renderOnce: function () { renderer.render(scene, camera); },
      dispose: function () {
        stop();
        if (ro) ro.disconnect();
        controls.dispose();
        renderer.dispose();
        scene.traverse(function (o) {
          if (o.geometry) o.geometry.dispose();
          if (o.material) {
            var ms = Array.isArray(o.material) ? o.material : [o.material];
            ms.forEach(function (m) {
              if (!m) return;
              Object.keys(m).forEach(function (k) { if (m[k] && m[k].isTexture) m[k].dispose(); });
              m.dispose();
            });
          }
        });
      }
    };
  };

  AFW.stats = function (loaded) {
    var T = window.AFWThree;
    var s = T.sceneStats(loaded.scene);
    var json = loaded.gltf && loaded.gltf.parser && loaded.gltf.parser.json;
    var ext = [];
    if (json) {
      (json.extensionsUsed || []).forEach(function (x) { if (ext.indexOf(x) < 0) ext.push(x); });
      (json.extensionsRequired || []).forEach(function (x) { if (ext.indexOf(x) < 0) ext.push(x); });
    }
    var tex = [];
    s.images.forEach(function (v, k) { tex.push({ w: v.w, h: v.h }); });
    var anims = (loaded.animations || []).map(function (a) { return { name: a.name || 'clip', duration: a.duration || 0 }; });
    return {
      triangles: Math.round(s.triangles), vertices: Math.round(s.vertices),
      meshes: s.meshes, primitives: s.primitives, drawCalls: s.drawCalls,
      materials: s.materials.size, textures: s.textures.size, images: tex,
      textureMB: +T.estimateTextureMB(tex).toFixed(2),
      skinnedMeshes: s.skinnedMeshes, bones: s.bones, morphTargets: s.morphTargets,
      animations: anims, noUV: s.noUV, extensions: ext,
      fileSize: loaded.buffer ? loaded.buffer.byteLength : 0
    };
  };

  AFW.warnLarge = function (input, lang, thresholdMB) {
    var files = input.files;
    if (!files || !files.length) return;
    var total = 0;
    for (var i = 0; i < files.length; i++) total += files[i].size || 0;
    var mb = total / 1048576;
    if (mb < (thresholdMB || 50)) return;
    var text = {
      en: 'Large asset (' + mb.toFixed(1) + ' MB). 3D parsing happens in this tab and may be slow or exceed mobile memory. Use a desktop browser for files over 100 MB.',
      ja: '大きいアセット（' + mb.toFixed(1) + ' MB）。3D解析はこのタブ内で行うため、時間がかかるかモバイルのメモリを超える可能性があります。100MBを超える場合はデスクトップブラウザを使ってください。',
      zh: '资产较大（' + mb.toFixed(1) + ' MB）。3D 解析在本标签页内进行，可能较慢或超出手机内存。超过 100 MB 建议使用桌面浏览器。'
    };
    var root = input.closest('.afw-tool');
    var l = (root && root.getAttribute('data-lang')) || 'en';
    var note = input.parentNode.querySelector('.afw-size-warn');
    if (!note) {
      note = document.createElement('div');
      note.className = 'afw-size-warn';
      input.insertAdjacentElement('afterend', note);
    }
    note.textContent = text[l] || text.en;
  };

  AFW.imageToCanvas = async function (file, max) {
    var url = await AFW.read(file, 'dataURL');
    var img = await new Promise(function (res, rej) {
      var i = new Image();
      i.onload = function () { res(i); };
      i.onerror = rej;
      i.src = url;
    });
    var w = img.naturalWidth, h = img.naturalHeight;
    var scale = max ? Math.min(1, max / Math.max(w, h)) : 1;
    var c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w * scale));
    c.height = Math.max(1, Math.round(h * scale));
    var ctx = c.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, c.width, c.height);
    return c;
  };

  AFW.canvasBlob = function (canvas, mime, quality) {
    return new Promise(function (res) { canvas.toBlob(res, mime || 'image/png', quality); });
  };
})();
