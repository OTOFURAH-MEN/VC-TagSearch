// ==UserScript==
// @name         VC TagSearch
// @name:ja      VC TagSearch
// @namespace    https://github.com/OTOFURAH-MEN
// @version      1.0.1
// @description  Add post search for VOISING CONNECT.
// @description:ja  VOISING CONNECTに投稿をタグで検索する機能を追加します。
// @license      MIT
// @author       OTOFURAH-MEN
// @match        https://www.connect.voising-official.com/*
// @grant        none
// @supportURL   https://github.com/OTOFURAH-MEN/VC-TagSearch/issues
// @updateURL    https://update.greasyfork.org/scripts/613011/VC%20TagSearch.meta.js
// @downloadURL  https://update.greasyfork.org/scripts/613011/VC%20TagSearch.user.js
// ==/UserScript==


(function() {
    'use strict';
    //定義部
    function addTagSearch() {
        var header = document.getElementsByClassName(
            'Header_inner__BVnm6'
        )[0];

        if (!header) return;
        if (document.getElementById('tag_search_form')) return;
    //本体
        var html = `
            <form id="tag_search_form" class="tag-search-form">
                <div class="tag-search-group">
                <span class="tag-search-prefix"><strong>#</strong></span>
                    <input type="text"
                           class="form-control"
                           id="tag_search"
                           placeholder="タグで検索">
                    <div class="mx-auto p-2">
                        <button type="submit" class="btn btn-info;">
                            <strong>検索</strong>
                        </button>
                    </div>
                </div>
            </form>
        `;

        var style = `
            .tag-search-form {
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
            }

            .tag-search-group {
                display: flex;
                align-items: center;
                gap: 5px;
            }

            .tag-search-prefix {
                padding: 5px 10px;
                background: #eee;
                border: 1px solid #ccc;
                border-radius: 5px;
            }

            .tag-search-group input {
                height: 35px;
                width: 280px;
                padding: 5px;
                border: 1px solid #ccc;
                border-radius: 5px;
            }

            .tag-search-group button {
                height: 35px;
                padding: 0 15px;
                border: none;
                border-radius: 5px;
                background: #0dcaf0;
                color: #000;
                cursor: pointer;
            }
`;

        //挿入部
        header.insertAdjacentHTML('beforeend', html);
        if (!document.getElementById('tag_search_style')) {
            var css = document.createElement('style');
            css.id = 'tag_search_style';
            css.textContent = style;
            document.head.appendChild(css);
        }

        //検索処理部
        var form = document.getElementById('tag_search_form');
        form.addEventListener('submit', function(event) {
            event.preventDefault();
            var name = document.getElementById('tag_search').value.trim();
            if (!name) return;
            var url = new URL(
                'https://www.connect.voising-official.com/ja/feeds'
            );
            url.searchParams.set('q', '#' + name);
            window.location.href = url.toString();
        });
    }

    //これ入れないとダメっぽい。
    var observer = new MutationObserver(function() {
        addTagSearch();
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

    // 初回実行
    addTagSearch();

})();
