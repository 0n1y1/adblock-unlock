/*
 * This file is part of AdBlock  <https://getadblock.com/>,
 * Copyright (C) 2013-present  Adblock, Inc.
 *
 * AdBlock is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License version 3 as
 * published by the Free Software Foundation.
 *
 * AdBlock is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with AdBlock.  If not, see <http://www.gnu.org/licenses/>.
 */

/* For ESLint: List any global identifiers used in this file below */
/* global License, MABPayment, localizePage, activateTab, translate,
   initializeProxies, settings */

$(async () => {
  await initializeProxies();
  localizePage();

  if (!License || $.isEmptyObject(License) || !MABPayment) {
    return;
  }

  const payInfo = MABPayment.initialize("mab");
  MABPayment.paidUserLogic(payInfo);
  $("#premium-tab-header > span > span.page-title").text(translate("myadblock_options_page_header"));

  $(".mab-feature:not(.locked) a").on("click", function goToTab() {
    activateTab($(this).attr("href"));
  });

  if (settings) {
    const optionsTheme = settings.color_themes.options_page;
    if (optionsTheme === "dark_theme") {
      $("#themes-preview").attr("src", "icons/themes_lighttext.svg");
    } else {
      $("#themes-preview").attr("src", "icons/themes_darktext.svg");
    }
  }
});
