const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const sourcemaps = require('gulp-sourcemaps');
const autoprefixer = require('gulp-autoprefixer');
const cleanCSS = require('gulp-clean-css');
const browserSync = require('browser-sync').create();
const del = require('del');
const concat = require('gulp-concat');
const uglify = require('gulp-uglify');
const rename = require('gulp-rename');

// Fayl yo'llari
const paths = {
  styles: {
    src: 'assets/scss/**/*.scss',
    dest: 'assets/css'
  },
  html: {
    src: './*.html'
  },
  vendors: {
    css: [
      'node_modules/bootstrap/dist/css/bootstrap.min.css'
    ],
    js: [
      'node_modules/bootstrap/dist/js/bootstrap.bundle.min.js',
      'node_modules/jquery/dist/jquery.min.js'
    ],
    dest: 'dist'
  }
};

// SCSS → CSS
function styles() {
  return gulp.src(paths.styles.src)
    .pipe(sourcemaps.init())
    .pipe(sass().on('error', sass.logError))
    .pipe(autoprefixer())
    .pipe(cleanCSS())
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest(paths.styles.dest))
    .pipe(browserSync.stream());
}

// Tozalash
function clean() {
  return del(['assets/css', 'dist']);
}

// Vendor fayllarni yig‘ish (buildVendors)
function buildVendors(done) {
  // CSS
  gulp.src(paths.vendors.css)
    .pipe(concat('vendors.css'))
    .pipe(cleanCSS())
    .pipe(rename({ suffix: '.min' }))
    .pipe(gulp.dest(`${paths.vendors.dest}/css`));

  // JS
  gulp.src(paths.vendors.js)
    .pipe(concat('vendors.js'))
    .pipe(uglify())
    .pipe(rename({ suffix: '.min' }))
    .pipe(gulp.dest(`${paths.vendors.dest}/js`));

  done();
}

// Brauzerni jonli yangilash
function serve() {
  browserSync.init({
    server: {
      baseDir: './'
    }
  });
  gulp.watch(paths.styles.src, styles);
  gulp.watch(paths.html.src).on('change', browserSync.reload);
}

// Asosiy komandalar
exports.clean = clean;
exports.styles = styles;
exports.watch = gulp.series(clean, styles, serve);
exports.buildVendors = buildVendors;
exports.default = exports.watch;
