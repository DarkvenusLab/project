/**
 * ============================================================================
 * EA-Rank ラボ：稼働ブローカー マスタ設定 (js/brokers.js)
 * ============================================================================
 * 【運用・IBリンク設定方法】
 * 1. パートナー(IB)契約が有効なブローカーは、該当エントリの
 *      partnerUrl: "https://..." (発行されたTracking URL)
 *      isPartner: true
 *    に変更してください。
 * 2. 変更した瞬間に、ランキング一覧(ea/index.html)および個別詳細(ea/detail.html)
 *    の該当EAすべてのボタンが自動的にIBリンクへ切り替わり、
 *    「PR」バッジと rel="noopener noreferrer nofollow sponsored" が付与されます。
 * 3. 未契約(isPartner: false)のブローカーは、officialUrl（通常の公式サイト）へ
 *    通常リンクとして遷移します。
 * 4. 紹介を停止したいブローカーが出た場合は isPartner: false に戻すか、
 *    officialUrl を空文字にするだけでサイト全体から一括でリンク停止できます。
 * ============================================================================
 */
(function (root) {
  'use strict';

  const BROKER_LIST = [
    {
      key: 'icmarkets',
      displayName: 'IC Markets',
      aliases: ['ic markets', 'icmarkets', 'icmarket', 'raw trading', 'rawtrading'],
      officialUrl: 'https://www.ic.com/jp/',
      // 承認済みIB紹介リンク（キャンペーンID: 96537）
      partnerUrl: 'https://www.ic.com/jp/?camp=96537',
      isPartner: true,
      note: ''
    },
    {
      key: 'ictrading',
      displayName: 'IC Trading',
      aliases: ['ic trading', 'ictrading'],
      officialUrl: 'https://www.ictrading.com/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'axiory',
      displayName: 'AXIORY',
      aliases: ['axiory'],
      officialUrl: 'https://www.axiory.com/jp/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'exness',
      displayName: 'Exness',
      aliases: ['exness'],
      officialUrl: 'https://www.exness.com/ja/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'xm',
      displayName: 'XMTrading',
      aliases: ['xmtrading', 'xm global', 'xm.com', 'tradexfin'],
      wordAliases: ['xm'],
      officialUrl: 'https://www.xmtrading.com/jp/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'vantage',
      displayName: 'Vantage Trading',
      aliases: ['vantage'],
      officialUrl: 'https://www.vantagetradings.com/ja/',
      // 承認済みIB紹介リンク（affid: 7141726）
      partnerUrl: 'https://www.vantagetradings.com/open-live-account/?affid=7141726',
      isPartner: true,
      note: ''
    },
    {
      key: 'titanfx',
      displayName: 'Titan FX',
      aliases: ['titan fx', 'titanfx'],
      officialUrl: 'https://titanfx.com/jp',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'threetrader',
      displayName: 'ThreeTrader',
      aliases: ['threetrader', 'three trader'],
      officialUrl: 'https://www.threetrader.com/jp',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'hfm',
      displayName: 'HFM (HotForex)',
      aliases: ['hfm', 'hotforex', 'hf markets', 'hfmarkets'],
      officialUrl: 'https://www.hfm.com/int/jp/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'fxgt',
      displayName: 'FXGT',
      aliases: ['fxgt'],
      officialUrl: 'https://fxgt.com/ja/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'roboforex',
      displayName: 'RoboForex',
      aliases: ['roboforex', 'robo forex', 'robomarkets'],
      officialUrl: 'https://www.roboforex.com/',
      partnerUrl: '',
      isPartner: false,
      note: '※日本居住者の新規口座開設非対応の場合あり'
    },
    {
      key: 'pepperstone',
      displayName: 'Pepperstone',
      aliases: ['pepperstone'],
      officialUrl: 'https://pepperstone.com/',
      partnerUrl: '',
      isPartner: false,
      note: '※日本居住者の新規口座開設非対応'
    },
    {
      key: 'tickmill',
      displayName: 'Tickmill',
      aliases: ['tickmill'],
      officialUrl: 'https://www.tickmill.com/',
      partnerUrl: '',
      isPartner: false,
      note: '※日本居住者の新規口座開設非対応の場合あり'
    },
    {
      key: 'fpmarkets',
      displayName: 'FP Markets',
      aliases: ['fp markets', 'fpmarkets'],
      officialUrl: 'https://www.fpmarkets.com/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'fusionmarkets',
      displayName: 'Fusion Markets',
      aliases: ['fusion markets', 'fusionmarkets'],
      officialUrl: 'https://fusionmarkets.com/',
      partnerUrl: '',
      isPartner: false,
      note: '※日本居住者の新規口座開設非対応の場合あり'
    },
    {
      key: 'eightcap',
      displayName: 'Eightcap',
      aliases: ['eightcap'],
      officialUrl: 'https://www.eightcap.com/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'vtmarkets',
      displayName: 'VT Markets',
      aliases: ['vt markets', 'vtmarkets'],
      officialUrl: 'https://www.vtmarkets.com/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'fbs',
      displayName: 'FBS',
      aliases: ['fbs'],
      officialUrl: 'https://fbs.com/',
      partnerUrl: '',
      isPartner: false,
      note: '※日本居住者の新規口座開設非対応の場合あり'
    },
    {
      key: 'justmarkets',
      displayName: 'JustMarkets',
      aliases: ['justmarkets', 'justforex'],
      officialUrl: 'https://justmarkets.com/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'puprime',
      displayName: 'PU Prime',
      aliases: ['pu prime', 'puprime', 'pacific union'],
      officialUrl: 'https://www.puprime.com/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'blackbull',
      displayName: 'BlackBull Markets',
      aliases: ['blackbull'],
      officialUrl: 'https://blackbull.com/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'darwinex',
      displayName: 'Darwinex',
      aliases: ['darwinex'],
      officialUrl: 'https://www.darwinex.com/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'dukascopy',
      displayName: 'Dukascopy',
      aliases: ['dukascopy'],
      officialUrl: 'https://www.dukascopy.com/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'oanda',
      displayName: 'OANDA',
      aliases: ['oanda'],
      officialUrl: 'https://www.oanda.jp/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'moneta',
      displayName: 'Moneta Markets',
      aliases: ['moneta markets', 'monetamarkets'],
      officialUrl: 'https://www.monetamarkets.com/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'admiral',
      displayName: 'Admirals (Admiral Markets)',
      aliases: ['admiral markets', 'admirals'],
      officialUrl: 'https://admiralmarkets.com/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'litefinance',
      displayName: 'LiteFinance',
      aliases: ['litefinance', 'liteforex'],
      officialUrl: 'https://www.litefinance.org/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'alpari',
      displayName: 'Alpari',
      aliases: ['alpari'],
      officialUrl: 'https://alpari.com/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'avatrade',
      displayName: 'AvaTrade',
      aliases: ['avatrade'],
      officialUrl: 'https://www.avatrade.co.jp/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'octa',
      displayName: 'Octa (OctaFX)',
      aliases: ['octafx', 'octa markets'],
      officialUrl: 'https://www.octafx.com/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'fxpro',
      displayName: 'FxPro',
      aliases: ['fxpro'],
      officialUrl: 'https://www.fxpro.com/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'fxopen',
      displayName: 'FXOpen',
      aliases: ['fxopen'],
      officialUrl: 'https://www.fxopen.com/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'blueberry',
      displayName: 'Blueberry Markets',
      aliases: ['blueberry'],
      officialUrl: 'https://blueberrymarkets.com/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'globalprime',
      displayName: 'Global Prime',
      aliases: ['global prime', 'globalprime'],
      officialUrl: 'https://www.globalprime.com/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'ironfx',
      displayName: 'IronFX',
      aliases: ['ironfx'],
      officialUrl: 'https://www.ironfx.com/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'landprime',
      displayName: 'Land Prime (LAND-FX)',
      aliases: ['land prime', 'landprime', 'land-fx', 'landfx'],
      officialUrl: 'https://www.landprime.com/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'bigboss',
      displayName: 'BigBoss',
      aliases: ['bigboss'],
      officialUrl: 'https://www.bigboss-financial.com/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'is6fx',
      displayName: 'IS6FX',
      aliases: ['is6fx'],
      officialUrl: 'https://is6.com/ja',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'traders_trust',
      displayName: 'TradersTrust (TTCM)',
      aliases: ['traderstrust', 'traders trust', 'ttcm'],
      officialUrl: 'https://traders-trust.com/ja/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'myfxmarkets',
      displayName: 'MYFX Markets',
      aliases: ['myfx markets', 'myfxmarkets'],
      officialUrl: 'https://myfxmarkets.com/ja/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    },
    {
      key: 'easymarkets',
      displayName: 'easyMarkets',
      aliases: ['easymarkets'],
      officialUrl: 'https://www.easymarkets.com/',
      partnerUrl: '',
      isPartner: false,
      note: ''
    }
  ];

  const EMPTY_BROKER_VALUES = new Set(['', '-', 'n/a', '不明', '公式フォワード口座']);

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeText(str) {
    return String(str || '').toLowerCase().replace(/[\s\-_.]+/g, '');
  }

  function resolveBroker(rawBroker) {
    const rawName = String(rawBroker == null ? '' : rawBroker).trim();
    if (!rawName || EMPTY_BROKER_VALUES.has(rawName.toLowerCase())) {
      return null;
    }

    const lower = rawName.toLowerCase();
    const norm = normalizeText(rawName);

    for (let i = 0; i < BROKER_LIST.length; i++) {
      const entry = BROKER_LIST[i];
      const aliases = entry.aliases || [];
      let matched = aliases.some(function (alias) {
        return norm.includes(normalizeText(alias));
      });

      if (!matched && Array.isArray(entry.wordAliases)) {
        matched = entry.wordAliases.some(function (word) {
          const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          return new RegExp('(?:^|[^a-z0-9])' + escaped + '(?:$|[^a-z0-9])', 'i').test(lower);
        });
      }

      if (matched) {
        const hasPartner = Boolean(entry.isPartner && entry.partnerUrl);
        const url = hasPartner ? entry.partnerUrl : (entry.officialUrl || null);
        return {
          matched: true,
          key: entry.key,
          rawName: rawName,
          displayName: entry.displayName,
          url: url,
          isPartner: hasPartner,
          note: entry.note || ''
        };
      }
    }

    return {
      matched: false,
      key: 'custom',
      rawName: rawName,
      displayName: rawName,
      url: null,
      isPartner: false,
      note: ''
    };
  }

  function trackBrokerClick(brokerName, eaName, isPartner, placement) {
    if (typeof root.gtag === 'function') {
      root.gtag('event', 'click_broker_link', {
        broker_name: brokerName || '',
        ea_name: eaName || '',
        is_partner: Boolean(isPartner),
        placement: placement || ''
      });
    }
  }

  function trackFromEl(el) {
    if (!el || !el.dataset) return;
    trackBrokerClick(
      el.dataset.broker || '',
      el.dataset.ea || '',
      el.dataset.partner === 'true',
      el.dataset.placement || ''
    );
  }

  function buildBrokerButtonHtml(rawBroker, options) {
    const opts = options || {};
    const eaName = opts.eaName || '';
    const placement = opts.placement || 'ranking_card';
    const subLabel = opts.subLabel || 'フォワード同一環境を確認';

    const resolved = resolveBroker(rawBroker);
    if (!resolved) return '';

    if (resolved.url) {
      const relAttr = resolved.isPartner ? 'noopener noreferrer nofollow sponsored' : 'noopener noreferrer';
      const prBadge = resolved.isPartner ? '<span class="broker-pr-pill">PR</span>' : '';
      const noteHtml = resolved.note ? '<div class="broker-btn-note">' + escapeHtml(resolved.note) + '</div>' : '';

      return (
        '<div class="side-broker-action">' +
          '<a href="' + escapeHtml(resolved.url) + '" target="_blank" rel="' + relAttr + '"' +
             ' class="action-btn btn-broker-full' + (resolved.isPartner ? ' is-partner' : '') + '"' +
             ' data-broker="' + escapeHtml(resolved.displayName) + '"' +
             ' data-ea="' + escapeHtml(eaName) + '"' +
             ' data-partner="' + (resolved.isPartner ? 'true' : 'false') + '"' +
             ' data-placement="' + escapeHtml(placement) + '"' +
             ' onclick="window.BrokerMaster && window.BrokerMaster.trackFromEl(this)"' +
             ' title="公式稼働ブローカー：' + escapeHtml(resolved.displayName) + ' 公式サイトへ">' +
            '<span class="broker-btn-left">' +
              '<i class="fa-solid fa-building-columns"></i>' +
              '<span class="broker-btn-label">稼働ブローカー：<strong>' + escapeHtml(resolved.displayName) + '</strong></span>' +
              prBadge +
            '</span>' +
            '<span class="broker-btn-right">' +
              '<span>' + escapeHtml(subLabel) + '</span>' +
              '<i class="fa-solid fa-arrow-up-right-from-square"></i>' +
            '</span>' +
          '</a>' +
          noteHtml +
        '</div>'
      );
    }

    return (
      '<div class="side-broker-action">' +
        '<div class="action-btn btn-broker-full btn-broker-info">' +
          '<span class="broker-btn-left">' +
            '<i class="fa-solid fa-building-columns"></i>' +
            '<span class="broker-btn-label">稼働ブローカー：<strong>' + escapeHtml(resolved.displayName) + '</strong></span>' +
          '</span>' +
          '<span class="broker-btn-right">' +
            '<span>公式フォワード稼働口座</span>' +
          '</span>' +
        '</div>' +
      '</div>'
    );
  }

  function buildBrokerInlineHtml(rawBroker, options) {
    const opts = options || {};
    const eaName = opts.eaName || '';
    const placement = opts.placement || 'inline';
    const fallbackText = opts.fallbackText || '公式フォワード口座';

    const resolved = resolveBroker(rawBroker);
    if (!resolved) {
      return escapeHtml(fallbackText);
    }

    if (resolved.url) {
      const relAttr = resolved.isPartner ? 'noopener noreferrer nofollow sponsored' : 'noopener noreferrer';
      const prBadge = resolved.isPartner ? ' <span class="broker-pr-pill-sm">PR</span>' : '';
      return (
        '<a href="' + escapeHtml(resolved.url) + '" target="_blank" rel="' + relAttr + '"' +
           ' class="broker-inline-link"' +
           ' data-broker="' + escapeHtml(resolved.displayName) + '"' +
           ' data-ea="' + escapeHtml(eaName) + '"' +
           ' data-partner="' + (resolved.isPartner ? 'true' : 'false') + '"' +
           ' data-placement="' + escapeHtml(placement) + '"' +
           ' onclick="window.BrokerMaster && window.BrokerMaster.trackFromEl(this)"' +
           ' title="公式稼働ブローカー：' + escapeHtml(resolved.displayName) + ' 公式サイトへ">' +
          escapeHtml(resolved.displayName) + prBadge + ' <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:0.7em;"></i>' +
        '</a>'
      );
    }

    return escapeHtml(resolved.displayName);
  }

  const BrokerMaster = {
    BROKER_LIST: BROKER_LIST,
    escapeHtml: escapeHtml,
    resolveBroker: resolveBroker,
    trackBrokerClick: trackBrokerClick,
    trackFromEl: trackFromEl,
    buildBrokerButtonHtml: buildBrokerButtonHtml,
    buildBrokerInlineHtml: buildBrokerInlineHtml
  };

  root.BrokerMaster = BrokerMaster;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = BrokerMaster;
  }
})(typeof window !== 'undefined' ? window : globalThis);
