export interface LocaleDefinition {
  locale: string;
  editor: {
    placeholder: string;
    /**
     * Read by screen readers only, to tell how to move the focus out of the editor.
     */
    escapeHint: string;
    cancel: string;
    confirm: string;
    embedTitle: string;
    accordion: {
      titlePlaceholder: string;
      contentPlaceholder: string;
    };
    facebook: {
      inputPlaceholder: string;
      blockPlaceholder: string;
      hint: string;
      confirmText: string;
    };
    htmlImport: {
      inputPlaceholder: string;
      hint: string;
      confirmText: string;
    };
    googleMap: {
      inputPlaceholder: string;
      blockPlaceholder: string;
      hint: string;
      confirmText: string;
    };
    image: {
      captionInputPlaceholder: string;
    };
    instagram: {
      inputPlaceholder: string;
      blockPlaceholder: string;
      hint: string;
      confirmText: string;
    };
    link: {
      inputPlaceholder: string;
    };
    footnote: {
      inputPlaceholder: string;
    };
    readMore: string;
    twitter: {
      tweet: {
        inputPlaceholder: string;
        blockPlaceholder: string;
        hint: string;
        confirmText: string;
      };
    };
    podcastApple: {
      inputPlaceholder: string;
      blockPlaceholder: string;
      hint: string;
      confirmText: string;
    };
    spotify: {
      inputPlaceholder: string;
      blockPlaceholder: string;
      hint: string;
      confirmText: string;
    };
    youtube: {
      inputPlaceholder: string;
      blockPlaceholder: string;
      hint: string;
      confirmText: string;
    };
    vimeo: {
      inputPlaceholder: string;
      blockPlaceholder: string;
      hint: string;
      confirmText: string;
    };
    video: {
      inputPlaceholder: string;
    };
    toolbar: {
      accordion: string;
      alignCenter: string;
      alignLeft: string;
      alignRight: string;
      bold: string;
      card: string;
      carousel: string;
      dance: string;
      divider: string;
      drama: string;
      embed: string;
      erase: string;
      facebook: string;
      footnote: string;
      heading1: string;
      heading2: string;
      heading3: string;
      heading4: string;
      heading5: string;
      heading6: string;
      highlight: string;
      image: string;
      instagram: string;
      italic: string;
      link: string;
      orderedList: string;
      googleMap: string;
      paragraph: string;
      podcastApple: string;
      quote: string;
      readMore: string;
      sheetMusic: string;
      spotify: string;
      strikethrough: string;
      twitter: string;
      underline: string;
      unorderedList: string;
      unlink: string;
      video: string;
      vimeo: string;
      youtube: string;
    };
  };
}
