import { EmbedElement, EmbedStrategy } from '@quadrats/common/embed';

export type GoogleMapEmbedElementData = {
  /**
   * The embeddable google map iframe src resolved from the pasted link,
   * which is always under `https://www.google.com/maps`.
   */
  mapSrc: string;
};

export type GoogleMapEmbedElement = EmbedElement & GoogleMapEmbedElementData;

export type GoogleMapEmbedStrategy = EmbedStrategy<GoogleMapEmbedElementData, string>;

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const GoogleMapEmbedStrategy: GoogleMapEmbedStrategy = {
  serialize: (embedCode) => {
    const url = embedCode.trim();

    /**
     * The html copied from google map share > embed a map,
     * e.g. <iframe src="https://www.google.com/maps/embed?pb=..."></iframe>
     */
    if (url.startsWith('<')) {
      const template = document.createElement('template');

      template.innerHTML = url;

      const src = template.content.querySelector('iframe')?.getAttribute('src');

      return src && /^https:\/\/www\.google\.com\/maps\/embed\?/.test(src) ? { mapSrc: src } : undefined;
    }

    /**
     * The iframe src copied from google map share > embed a map.
     */
    if (/^https:\/\/www\.google\.com\/maps\/embed\?/.test(url)) {
      return { mapSrc: url };
    }

    if (/^https:\/\/(www\.|maps\.)?google\.[a-z.]+\/maps/.test(url)) {
      /**
       * Links like https://www.google.com/maps/place/<name>/@25.0,121.5,17z/...
       */
      const place = /\/maps\/place\/([^/@?]+)/.exec(url)?.[1];

      if (place) {
        return { mapSrc: `https://www.google.com/maps?q=${place}&output=embed` };
      }

      /**
       * Links like https://www.google.com/maps/@25.0,121.5,17z
       */
      const coords = /@(-?\d+\.\d+),(-?\d+\.\d+)/.exec(url);

      if (coords) {
        return { mapSrc: `https://www.google.com/maps?q=${coords[1]},${coords[2]}&output=embed` };
      }

      /**
       * Links like https://www.google.com/maps?q=<query>
       */
      const query = /[?&]q=([^&]+)/.exec(url)?.[1];

      if (query) {
        return { mapSrc: `https://www.google.com/maps?q=${query}&output=embed` };
      }
    }
  },
  deserialize: ({ mapSrc }) => mapSrc,
  isElementDataValid: ({ mapSrc }) => typeof mapSrc === 'string' && /^https:\/\/www\.google\.com\/maps/.test(mapSrc),
};
