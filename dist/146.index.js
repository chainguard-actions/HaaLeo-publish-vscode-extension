"use strict";
exports.id = 146;
exports.ids = [146];
exports.modules = {

/***/ 17146:
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  createRawSource: () => (/* binding */ createRawSource)
});

// EXTERNAL MODULE: external "node:fs/promises"
var promises_ = __webpack_require__(51455);
// EXTERNAL MODULE: external "node:path"
var external_node_path_ = __webpack_require__(76760);
// EXTERNAL MODULE: external "path"
var external_path_ = __webpack_require__(16928);
;// CONCATENATED MODULE: ./node_modules/textextensions/edition-es2022-esm/index.js
/** List of text file extensions */
const list = [
    'Dockerfile',
    'Makefile',
    'Rakefile',
    'ada',
    'adb',
    'ads',
    'applescript',
    'as',
    'ascx',
    'asm',
    'asmx',
    'asp',
    'aspx',
    'atom',
    'bas',
    'bash',
    'bashrc',
    'bat',
    'bbcolors',
    'bdsgroup',
    'bdsproj',
    'bib',
    'bowerrc',
    'c',
    'cbl',
    'cc',
    'cfc',
    'cfg',
    'cfm',
    'cfml',
    'cgi',
    'clj',
    'cls',
    'cmake',
    'cmd',
    'cnf',
    'cob',
    'coffee',
    'coffeekup',
    'conf',
    'cpp',
    'cpt',
    'cpy',
    'crt',
    'cs',
    'csh',
    'cson',
    'csr',
    'css',
    'csslintrc',
    'csv',
    'ctl',
    'curlrc',
    'cxx',
    'dart',
    'dfm',
    'diff',
    'dockerignore',
    'dof',
    'dpk',
    'dproj',
    'dtd',
    'eco',
    'editorconfig',
    'ejs',
    'el',
    'emacs',
    'eml',
    'ent',
    'erb',
    'erl',
    'eslintignore',
    'eslintrc',
    'ex',
    'exs',
    'f',
    'f03',
    'f77',
    'f90',
    'f95',
    'fish',
    'for',
    'fpp',
    'frm',
    'ftn',
    'gemrc',
    'gitattributes',
    'gitconfig',
    'gitignore',
    'gitkeep',
    'gitmodules',
    'go',
    'gpp',
    'gradle',
    'groovy',
    'groupproj',
    'grunit',
    'gtmpl',
    'gvimrc',
    'h',
    'haml',
    'hbs',
    'hgignore',
    'hh',
    'hpp',
    'hrl',
    'hs',
    'hta',
    'htaccess',
    'htc',
    'htm',
    'html',
    'htpasswd',
    'hxx',
    'iced',
    'inc',
    'ini',
    'ino',
    'int',
    'irbrc',
    'itcl',
    'itermcolors',
    'itk',
    'jade',
    'java',
    'jhtm',
    'jhtml',
    'js',
    'jscsrc',
    'jshintignore',
    'jshintrc',
    'json',
    'json5',
    'jsonld',
    'jsp',
    'jspx',
    'jsx',
    'ksh',
    'less',
    'lhs',
    'lisp',
    'log',
    'ls',
    'lsp',
    'lua',
    'm',
    'mak',
    'map',
    'markdown',
    'master',
    'md',
    'mdown',
    'mdwn',
    'mdx',
    'metadata',
    'mht',
    'mhtml',
    'mjs',
    'mk',
    'mkd',
    'mkdn',
    'mkdown',
    'ml',
    'mli',
    'mm',
    'mxml',
    'nfm',
    'nfo',
    'njk',
    'noon',
    'npmignore',
    'npmrc',
    'nvmrc',
    'ops',
    'pas',
    'pasm',
    'patch',
    'pbxproj',
    'pch',
    'pem',
    'pg',
    'php',
    'php3',
    'php4',
    'php5',
    'phpt',
    'phtml',
    'pir',
    'pl',
    'pm',
    'pmc',
    'pod',
    'pot',
    'properties',
    'props',
    'pt',
    'pug',
    'py',
    'r',
    'rake',
    'rb',
    'rdoc',
    'rdoc_options',
    'resx',
    'rhtml',
    'rjs',
    'rlib',
    'rmd',
    'ron',
    'rs',
    'rss',
    'rst',
    'rtf',
    'rvmrc',
    'rxml',
    's',
    'sass',
    'scala',
    'scm',
    'scss',
    'seestyle',
    'sh',
    'shtml',
    'sls',
    'spec',
    'sql',
    'sqlite',
    'ss',
    'sss',
    'st',
    'strings',
    'sty',
    'styl',
    'stylus',
    'sub',
    'sublime-build',
    'sublime-commands',
    'sublime-completions',
    'sublime-keymap',
    'sublime-macro',
    'sublime-menu',
    'sublime-project',
    'sublime-settings',
    'sublime-workspace',
    'sv',
    'svc',
    'svg',
    't',
    'tcl',
    'tcsh',
    'terminal',
    'tex',
    'text',
    'textile',
    'tg',
    'tmLanguage',
    'tmTheme',
    'tmpl',
    'toml',
    'tpl',
    'ts',
    'tsv',
    'tsx',
    'tt',
    'tt2',
    'ttml',
    'txt',
    'v',
    'vb',
    'vbs',
    'vh',
    'vhd',
    'vhdl',
    'vim',
    'viminfo',
    'vimrc',
    'vue',
    'webapp',
    'wxml',
    'wxss',
    'x-php',
    'xaml',
    'xht',
    'xhtml',
    'xml',
    'xs',
    'xsd',
    'xsl',
    'xslt',
    'yaml',
    'yml',
    'zsh',
    'zshrc',
];
/* harmony default export */ const edition_es2022_esm = (list);

;// CONCATENATED MODULE: ./node_modules/binaryextensions/edition-es2022-esm/index.js
/** List of binary file extensions */
const edition_es2022_esm_list = [
    'dds',
    'eot',
    'gif',
    'ico',
    'jar',
    'jpeg',
    'jpg',
    'pdf',
    'png',
    'swf',
    'tga',
    'ttf',
    'zip',
];
/* harmony default export */ const binaryextensions_edition_es2022_esm = (edition_es2022_esm_list);

;// CONCATENATED MODULE: ./node_modules/istextorbinary/edition-es2017-esm/index.js
/* eslint no-use-before-define:0 */



/**
 * Determine if the filename and/or buffer is text.
 * Determined by extension checks first (if filename is available), otherwise if unknown extension or no filename, will perform a slower buffer encoding detection.
 * This order is done, as extension checks are quicker, and also because encoding checks cannot guarantee accuracy for chars between utf8 and utf16.
 * The extension checks are performed using the resources https://github.com/bevry/textextensions and https://github.com/bevry/binaryextensions
 * @param filename The filename for the file/buffer if available
 * @param buffer The buffer for the file if available
 * @returns Will be `null` if neither `filename` nor `buffer` were provided. Otherwise will be a boolean value with the detection result.
 */
function isText(filename, buffer) {
    // Test extensions
    if (filename) {
        // Extract filename
        const parts = external_path_.basename(filename).split('.').reverse();
        // Cycle extensions
        for (const extension of parts) {
            if (edition_es2022_esm.indexOf(extension) !== -1) {
                return true;
            }
            if (binaryextensions_edition_es2022_esm.indexOf(extension) !== -1) {
                return false;
            }
        }
    }
    // Fallback to encoding if extension check was not enough
    if (buffer) {
        return getEncoding(buffer) === 'utf8';
    }
    // No buffer was provided
    return null;
}
/**
 * Determine if the filename and/or buffer is binary.
 * Determined by extension checks first (if filename is available), otherwise if unknown extension or no filename, will perform a slower buffer encoding detection.
 * This order is done, as extension checks are quicker, and also because encoding checks cannot guarantee accuracy for chars between utf8 and utf16.
 * The extension checks are performed using the resources https://github.com/bevry/textextensions and https://github.com/bevry/binaryextensions
 * @param filename The filename for the file/buffer if available
 * @param buffer The buffer for the file if available
 * @returns Will be `null` if neither `filename` nor `buffer` were provided. Otherwise will be a boolean value with the detection result.
 */
function isBinary(filename, buffer) {
    const text = isText(filename, buffer);
    if (text == null)
        return null;
    return !text;
}
/**
 * Get the encoding of a buffer.
 * Checks the start, middle, and end of the buffer for characters that are unrecognized within UTF8 encoding.
 * History has shown that inspection at all three locations is necessary.
 * @returns Will be `null` if `buffer` was not provided. Otherwise will be either `'utf8'` or `'binary'`
 */
function getEncoding(buffer, opts) {
    var _a, _b;
    // Check
    if (!buffer)
        return null;
    // Prepare
    const textEncoding = 'utf8';
    const binaryEncoding = 'binary';
    const chunkLength = (_a = opts === null || opts === void 0 ? void 0 : opts.chunkLength) !== null && _a !== void 0 ? _a : 24;
    let chunkBegin = (_b = opts === null || opts === void 0 ? void 0 : opts.chunkBegin) !== null && _b !== void 0 ? _b : 0;
    // Discover
    if ((opts === null || opts === void 0 ? void 0 : opts.chunkBegin) == null) {
        // Start
        let encoding = getEncoding(buffer, { chunkLength, chunkBegin });
        if (encoding === textEncoding) {
            // Middle
            chunkBegin = Math.max(0, Math.floor(buffer.length / 2) - chunkLength);
            encoding = getEncoding(buffer, {
                chunkLength,
                chunkBegin,
            });
            if (encoding === textEncoding) {
                // End
                chunkBegin = Math.max(0, buffer.length - chunkLength);
                encoding = getEncoding(buffer, {
                    chunkLength,
                    chunkBegin,
                });
            }
        }
        // Return
        return encoding;
    }
    else {
        // Extract
        chunkBegin = getChunkBegin(buffer, chunkBegin);
        if (chunkBegin === -1) {
            return binaryEncoding;
        }
        const chunkEnd = getChunkEnd(buffer, Math.min(buffer.length, chunkBegin + chunkLength));
        if (chunkEnd > buffer.length) {
            return binaryEncoding;
        }
        const contentChunkUTF8 = buffer.toString(textEncoding, chunkBegin, chunkEnd);
        // Detect encoding
        for (let i = 0; i < contentChunkUTF8.length; ++i) {
            const charCode = contentChunkUTF8.charCodeAt(i);
            if (charCode === 65533 || charCode <= 8) {
                // 8 and below are control characters (e.g. backspace, null, eof, etc.)
                // 65533 is the unknown character
                // console.log(charCode, contentChunkUTF8[i])
                return binaryEncoding;
            }
        }
        // Return
        return textEncoding;
    }
}
// ====================================
// The functions below are created to handle multibyte utf8 characters.
// To understand how the encoding works, check this article: https://en.wikipedia.org/wiki/UTF-8#Encoding
// @todo add documentation for these
function getChunkBegin(buf, chunkBegin) {
    // If it's the beginning, just return.
    if (chunkBegin === 0) {
        return 0;
    }
    if (!isLaterByteOfUtf8(buf[chunkBegin])) {
        return chunkBegin;
    }
    let begin = chunkBegin - 3;
    if (begin >= 0) {
        if (isFirstByteOf4ByteChar(buf[begin])) {
            return begin;
        }
    }
    begin = chunkBegin - 2;
    if (begin >= 0) {
        if (isFirstByteOf4ByteChar(buf[begin]) ||
            isFirstByteOf3ByteChar(buf[begin])) {
            return begin;
        }
    }
    begin = chunkBegin - 1;
    if (begin >= 0) {
        // Is it a 4-byte, 3-byte utf8 character?
        if (isFirstByteOf4ByteChar(buf[begin]) ||
            isFirstByteOf3ByteChar(buf[begin]) ||
            isFirstByteOf2ByteChar(buf[begin])) {
            return begin;
        }
    }
    return -1;
}
function getChunkEnd(buf, chunkEnd) {
    // If it's the end, just return.
    if (chunkEnd === buf.length) {
        return chunkEnd;
    }
    let index = chunkEnd - 3;
    if (index >= 0) {
        if (isFirstByteOf4ByteChar(buf[index])) {
            return chunkEnd + 1;
        }
    }
    index = chunkEnd - 2;
    if (index >= 0) {
        if (isFirstByteOf4ByteChar(buf[index])) {
            return chunkEnd + 2;
        }
        if (isFirstByteOf3ByteChar(buf[index])) {
            return chunkEnd + 1;
        }
    }
    index = chunkEnd - 1;
    if (index >= 0) {
        if (isFirstByteOf4ByteChar(buf[index])) {
            return chunkEnd + 3;
        }
        if (isFirstByteOf3ByteChar(buf[index])) {
            return chunkEnd + 2;
        }
        if (isFirstByteOf2ByteChar(buf[index])) {
            return chunkEnd + 1;
        }
    }
    return chunkEnd;
}
function isFirstByteOf4ByteChar(byte) {
    // eslint-disable-next-line no-bitwise
    return byte >> 3 === 30; // 11110xxx?
}
function isFirstByteOf3ByteChar(byte) {
    // eslint-disable-next-line no-bitwise
    return byte >> 4 === 14; // 1110xxxx?
}
function isFirstByteOf2ByteChar(byte) {
    // eslint-disable-next-line no-bitwise
    return byte >> 5 === 6; // 110xxxxx?
}
function isLaterByteOfUtf8(byte) {
    // eslint-disable-next-line no-bitwise
    return byte >> 6 === 2; // 10xxxxxx?
}

;// CONCATENATED MODULE: ./node_modules/@secretlint/source-creator/module/index.js



const detectContentType = (filePath, content) => {
    if (isBinary(filePath, content)) {
        return "binary";
    }
    else if (isText(filePath, content)) {
        return "text";
    }
    else {
        return "unknown";
    }
};
const createRawSource = async (filePath) => {
    const content = await promises_.readFile(filePath);
    const contentType = detectContentType(filePath, content);
    return {
        filePath,
        content: content.toString(),
        ext: external_node_path_.extname(filePath),
        contentType,
    };
};
//# sourceMappingURL=index.js.map

/***/ })

};
;
//# sourceMappingURL=146.index.js.map