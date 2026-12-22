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
/* global License, getFormattedTabName */

const premiumPaymentAdblockUiServerLogger = new modulesAsGlobal.ewe.telemetry.ServerLogger(
  "adblock_ui",
);

const premiumTabNameMap = new Map([
  ["mab", "premium"],
  ["mab_themes", "themes"],
  ["mab_image_swap", "image_swap"],
  ["premium_filters", "premium_filters"],
]);

/* eslint-disable-next-line no-unused-vars, @typescript-eslint/no-unused-vars */
const MABPayment = (function mabPayment() {
  return {
    // Called to generate the correct info necessary to display/hide/use the CTA in the template
    // Input:
    // page:string - name of script of origin and should match the suffix in the CTA ids
    initialize(page) {
      return {
        id: `locked-user-pay-section-${page}`,
        linkId: `get-it-now-${page}`,
        url: "",
      };
    },
    freeUserLogic(payInfo) {
      if (payInfo && payInfo.id) {
        $(`#${payInfo.id}`).hide();
      }
    },
    paidUserLogic(payInfo) {
      if (payInfo && payInfo.id) {
        $(`#${payInfo.id}`).hide();
      }
      $(".mab-feature.locked").removeClass("locked").addClass("hover-shadow");
      $(".theme-wrapper.locked").removeClass("locked");
      $(".overlay-icon").text("check");
    },
    displayUpsellCTA: async () => {
      $(".upsell-cta").hide();
    },
    userClickedPremiumCTA: () => {
      const openedTabName = getFormattedTabName();
      premiumPaymentAdblockUiServerLogger.behavior("options_page_tab_premium_cta", {
        tab: premiumTabNameMap.get(openedTabName),
        action: "clicked",
      });
    },
  };
})();
