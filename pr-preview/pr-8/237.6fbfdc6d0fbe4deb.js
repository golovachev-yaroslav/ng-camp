"use strict";
(self["webpackChunkangular"] = self["webpackChunkangular"] || []).push([[237],{

/***/ 2152:
/*!********************************************************!*\
  !*** ./apps/angular/src/core/services/auth.service.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AuthService: () => (/* binding */ AuthService)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 2978);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common/http */ 6409);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! rxjs */ 3527);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! rxjs */ 4526);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! rxjs */ 8823);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! rxjs */ 2831);
/* harmony import */ var _js_camp_angular_environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @js-camp/angular/environments/environment */ 3110);
/* harmony import */ var _js_camp_core_mappers_user_secret_mapper__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @js-camp/core/mappers/user-secret.mapper */ 4650);
/* harmony import */ var _js_camp_core_mappers_register_mapper__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @js-camp/core/mappers/register.mapper */ 3443);
/* harmony import */ var _js_camp_core_mappers_login_mapper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @js-camp/core/mappers/login.mapper */ 1095);
/* harmony import */ var _js_camp_core_models_app_error__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @js-camp/core/models/app-error */ 9917);
/* harmony import */ var _user_secret_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./user-secret.service */ 2244);










/** Endpoints for auth API. */
let AuthService = /*#__PURE__*/(() => {
  class AuthService {
    constructor() {
      this.httpService = (0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.inject)(_angular_common_http__WEBPACK_IMPORTED_MODULE_7__.HttpClient);
      this.userSecretStorage = (0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.inject)(_user_secret_service__WEBPACK_IMPORTED_MODULE_5__.UserSecretService);
      /** Url for this service. */
      this.authApiUrl = `${_js_camp_angular_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiUrl}/api/v1/auth/`;
      /** Url for register a user. */
      this.registerApiUrl = `${this.authApiUrl}register/`;
      /** Url for login a user. */
      this.loginApiUrl = `${this.authApiUrl}login/`;
    }
    /**
     * Register a user.
     * @param data Register data.
     */
    register(data) {
      return this.httpService.post(this.registerApiUrl, _js_camp_core_mappers_register_mapper__WEBPACK_IMPORTED_MODULE_2__.RegisterMapper.toDto(data)).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_8__.map)(secretDto => _js_camp_core_mappers_user_secret_mapper__WEBPACK_IMPORTED_MODULE_1__.UserSecretMapper.fromDto(secretDto)), (0,rxjs__WEBPACK_IMPORTED_MODULE_9__.catchError)(error => {
        if (error instanceof _angular_common_http__WEBPACK_IMPORTED_MODULE_7__.HttpErrorResponse) {
          const mappedError = _js_camp_core_mappers_register_mapper__WEBPACK_IMPORTED_MODULE_2__.RegisterMapper.validationErrorFromDto(error.error.errors);
          return (0,rxjs__WEBPACK_IMPORTED_MODULE_10__.throwError)(() => new _js_camp_core_models_app_error__WEBPACK_IMPORTED_MODULE_4__.AppValidationError(error.message, mappedError));
        }
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_10__.throwError)(() => new Error('Unknown error'));
      }));
    }
    /**
     * Login.
     * @param data Login data.
     */
    login(data) {
      return this.httpService.post(this.loginApiUrl, _js_camp_core_mappers_login_mapper__WEBPACK_IMPORTED_MODULE_3__.LoginMapper.toDto(data)).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_8__.map)(secretDto => _js_camp_core_mappers_user_secret_mapper__WEBPACK_IMPORTED_MODULE_1__.UserSecretMapper.fromDto(secretDto)), (0,rxjs__WEBPACK_IMPORTED_MODULE_11__.switchMap)(secret => this.userSecretStorage.save(secret)), (0,rxjs__WEBPACK_IMPORTED_MODULE_9__.catchError)(error => {
        if (error instanceof _angular_common_http__WEBPACK_IMPORTED_MODULE_7__.HttpErrorResponse) {
          const mappedError = _js_camp_core_mappers_login_mapper__WEBPACK_IMPORTED_MODULE_3__.LoginMapper.validationErrorFromDto(error.error.errors);
          return (0,rxjs__WEBPACK_IMPORTED_MODULE_10__.throwError)(() => new _js_camp_core_models_app_error__WEBPACK_IMPORTED_MODULE_4__.AppValidationError(error.message, mappedError));
        }
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_10__.throwError)(() => new Error('Unknown error'));
      }));
    }
    /** Logout. */
    logout() {
      return this.userSecretStorage.remove();
    }
    /** Init current user stream. */
    isAuthorizedUser() {
      return this.userSecretStorage.get().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_8__.map)(secret => Boolean(secret)));
    }
    static {
      this.ɵfac = function AuthService_Factory(__ngFactoryType__) {
        return new (__ngFactoryType__ || AuthService)();
      };
    }
    static {
      this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineInjectable"]({
        token: AuthService,
        factory: AuthService.ɵfac,
        providedIn: 'root'
      });
    }
  }
  return AuthService;
})();

/***/ }),

/***/ 7519:
/*!***********************************************************!*\
  !*** ./apps/angular/src/core/services/storage.service.ts ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   StorageService: () => (/* binding */ StorageService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 8001);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 756);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 2978);


/** Storage service. */
let StorageService = /*#__PURE__*/(() => {
  class StorageService {
    /**
     * Save data to storage.
     * @param key Key.
     * @param data Data for save.
     */
    save(key, data) {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.defer)(() => {
        localStorage.setItem(key, JSON.stringify(data));
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.of)(undefined);
      });
    }
    /**
     * Removes data from storage.
     * @param key Key.
     */
    remove(key) {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.defer)(() => {
        localStorage.removeItem(key);
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.of)(undefined);
      });
    }
    /**
     * Get item from storage by key.
     * @param key Key.
     */
    get(key) {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.defer)(() => {
        const value = localStorage.getItem(key);
        if (value != null) {
          try {
            return (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.of)(JSON.parse(value));
          } catch (error) {
            console.error(error);
            return (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.of)(null);
          }
        }
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.of)(null);
      });
    }
    static {
      this.ɵfac = function StorageService_Factory(__ngFactoryType__) {
        return new (__ngFactoryType__ || StorageService)();
      };
    }
    static {
      this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
        token: StorageService,
        factory: StorageService.ɵfac,
        providedIn: 'root'
      });
    }
  }
  return StorageService;
})();

/***/ }),

/***/ 2244:
/*!***************************************************************!*\
  !*** ./apps/angular/src/core/services/user-secret.service.ts ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UserSecretService: () => (/* binding */ UserSecretService)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 2978);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 3527);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 756);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 7236);
/* harmony import */ var _storage_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./storage.service */ 7519);




const SECRET_KEY = 'NG_SECRET_KEY';
/** User secret storage. */
let UserSecretService = /*#__PURE__*/(() => {
  class UserSecretService {
    constructor() {
      /** Storage service. */
      this.storageService = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_storage_service__WEBPACK_IMPORTED_MODULE_0__.StorageService);
      /** Current secret. */
      this.secret = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(null);
    }
    /**
     * Save a secret.
     * @param secret Secret to save.
     */
    save(secret) {
      return this.storageService.save(SECRET_KEY, secret).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.map)(() => {
        this.secret.set(secret.access);
        return secret;
      }));
    }
    /**
     * Get a secret.
     */
    get() {
      if (this.storageService.get(SECRET_KEY)) {
        return this.storageService.get(SECRET_KEY);
      }
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.of)(null);
    }
    /** Removes the secret. */
    remove() {
      return this.storageService.remove(SECRET_KEY).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.tap)(() => this.secret.set(null)));
    }
    static {
      this.ɵfac = function UserSecretService_Factory(__ngFactoryType__) {
        return new (__ngFactoryType__ || UserSecretService)();
      };
    }
    static {
      this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
        token: UserSecretService,
        factory: UserSecretService.ɵfac,
        providedIn: 'root'
      });
    }
  }
  return UserSecretService;
})();

/***/ }),

/***/ 58:
/*!********************************************************!*\
  !*** ./apps/angular/src/core/utils/form-validation.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FormValidation: () => (/* binding */ FormValidation)
/* harmony export */ });
/* harmony import */ var _js_camp_core_models_app_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @js-camp/core/models/app-error */ 9917);

/** Form validation. */
class FormValidation {
  /**
   * Check equal values.
   * @param controlName First value to compare.
   * @param checkControlName Second value to compare.
   */
  static matchControlValues(controlName, checkControlName) {
    return controls => {
      const control = controls.get(controlName);
      const checkControl = controls.get(checkControlName);
      if (checkControl?.errors && !checkControl.errors['matching']) {
        return null;
      }
      if (control?.value !== checkControl?.value) {
        controls.get(checkControlName)?.setErrors({
          matching: true
        });
        return {
          matching: true
        };
      }
      return null;
    };
  }
  /**
   * Fill the form with error data.
   * @param form Form to fill.
   * @param errors Array of errors.
   */
  static fillFormWithError(form, errors) {
    if (errors instanceof _js_camp_core_models_app_error__WEBPACK_IMPORTED_MODULE_0__.AppValidationError && errors.validationData) {
      const controlKeys = Object.keys(form.controls);
      controlKeys.forEach(key => {
        const error = errors?.validationData?.[key];
        const control = form.controls[key];
        if (error && control) {
          control.setErrors({
            invalid: error
          });
        }
      });
    }
  }
}

/***/ }),

/***/ 1095:
/*!*******************************************!*\
  !*** ./libs/core/mappers/login.mapper.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LoginMapper: () => (/* binding */ LoginMapper)
/* harmony export */ });
/* harmony import */ var _utils_extract_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/extract-error */ 1802);

/** Login mapper. */
var LoginMapper;
(function (LoginMapper) {
  /** @inheritdoc */
  function validationErrorFromDto(errorDto) {
    return {
      email: (0,_utils_extract_error__WEBPACK_IMPORTED_MODULE_0__.extractErrorMessages)(errorDto, 'email') || (0,_utils_extract_error__WEBPACK_IMPORTED_MODULE_0__.extractErrorMessages)(errorDto, 'no_active_account'),
      password: (0,_utils_extract_error__WEBPACK_IMPORTED_MODULE_0__.extractErrorMessages)(errorDto, 'password') || (0,_utils_extract_error__WEBPACK_IMPORTED_MODULE_0__.extractErrorMessages)(errorDto, 'password_entirely_numeric')
    };
  }
  LoginMapper.validationErrorFromDto = validationErrorFromDto;
  /**
   * Converts model to dto.
   * @param model User Secret model.
   */
  function toDto(model) {
    return {
      email: model.email,
      password: model.password
    };
  }
  LoginMapper.toDto = toDto;
})(LoginMapper || (LoginMapper = {}));

/***/ }),

/***/ 3443:
/*!**********************************************!*\
  !*** ./libs/core/mappers/register.mapper.ts ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RegisterMapper: () => (/* binding */ RegisterMapper)
/* harmony export */ });
/* harmony import */ var _utils_extract_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/extract-error */ 1802);

/** Register mapper. */
var RegisterMapper;
(function (RegisterMapper) {
  /** @inheritdoc */
  function validationErrorFromDto(errorDto) {
    return {
      email: (0,_utils_extract_error__WEBPACK_IMPORTED_MODULE_0__.extractErrorMessages)(errorDto, 'email') || (0,_utils_extract_error__WEBPACK_IMPORTED_MODULE_0__.extractErrorMessages)(errorDto, 'unique'),
      lastName: (0,_utils_extract_error__WEBPACK_IMPORTED_MODULE_0__.extractErrorMessages)(errorDto, 'last_name'),
      firstName: (0,_utils_extract_error__WEBPACK_IMPORTED_MODULE_0__.extractErrorMessages)(errorDto, 'first_name'),
      password: (0,_utils_extract_error__WEBPACK_IMPORTED_MODULE_0__.extractErrorMessages)(errorDto, 'password_too_common') || (0,_utils_extract_error__WEBPACK_IMPORTED_MODULE_0__.extractErrorMessages)(errorDto, 'password') || (0,_utils_extract_error__WEBPACK_IMPORTED_MODULE_0__.extractErrorMessages)(errorDto, 'password_entirely_numeric')
    };
  }
  RegisterMapper.validationErrorFromDto = validationErrorFromDto;
  /**
   * Converts model to dto.
   * @param model User Secret model.
   */
  function toDto(model) {
    return {
      email: model.email,
      last_name: model.lastName,
      first_name: model.firstName,
      password: model.password
    };
  }
  RegisterMapper.toDto = toDto;
})(RegisterMapper || (RegisterMapper = {}));

/***/ }),

/***/ 4650:
/*!*************************************************!*\
  !*** ./libs/core/mappers/user-secret.mapper.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UserSecretMapper: () => (/* binding */ UserSecretMapper)
/* harmony export */ });
/** User secret mapper. */
var UserSecretMapper;
(function (UserSecretMapper) {
  /**
   * Converts model to dto.
   * @param model User Secret model.
   */
  function toDto(model) {
    return {
      access: model.access,
      refresh: model.refresh
    };
  }
  UserSecretMapper.toDto = toDto;
  /**
   * Converts dto to model.
   * @param dto User Secret DTO.
   */
  function fromDto(dto) {
    return {
      access: dto.access,
      refresh: dto.refresh
    };
  }
  UserSecretMapper.fromDto = fromDto;
})(UserSecretMapper || (UserSecretMapper = {}));

/***/ }),

/***/ 9917:
/*!***************************************!*\
  !*** ./libs/core/models/app-error.ts ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppError: () => (/* binding */ AppError),
/* harmony export */   AppValidationError: () => (/* binding */ AppValidationError)
/* harmony export */ });
/**
 * Common application error.
 */
class AppError extends Error {
  constructor(message) {
    super(message);
    this.message = message;
  }
}
/**
 * Application validation error for certain Entity.
 */
class AppValidationError extends AppError {
  constructor(message, validationData) {
    super(message);
    this.validationData = validationData;
  }
}

/***/ }),

/***/ 1802:
/*!******************************************!*\
  !*** ./libs/core/utils/extract-error.ts ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   extractErrorMessages: () => (/* binding */ extractErrorMessages)
/* harmony export */ });
/**
 * Finds and extract errors by attribute.
 * @param errorsDto Validation DTO errors.
 * @param attribute Attribute.
 */
function extractErrorMessages(errorsDto, attribute) {
  return errorsDto?.filter(errorDto => errorDto['code'] === attribute).map(errorDto => errorDto['detail']).join(' ');
}

/***/ })

}]);