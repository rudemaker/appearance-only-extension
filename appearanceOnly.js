class AppearanceOnlySprite {
  getInfo() {
    return {
      id: 'appearanceonlysprite',
      name: 'Appearance Sprite',
      blocks: [
        {
          opcode: 'createSkinFromURL',
          blockType: Scratch.BlockType.COMMAND,
          text: 'URL [URL] から見た目を読み込み 名前を [NAME] にする',
          arguments: {
            URL: { type: Scratch.ArgumentType.STRING },
            NAME: { type: Scratch.ArgumentType.STRING }
          }
        },
        {
          opcode: 'applySkin',
          blockType: Scratch.BlockType.COMMAND,
          text: '見た目 [NAME] をスプライト [TARGET] に適用する',
          arguments: {
            NAME: { type: Scratch.ArgumentType.STRING },
            TARGET: { type: Scratch.ArgumentType.STRING }
          }
        }
      ]
    };
  }

  async createSkinFromURL(args) {
    const url = args.URL;
    const name = args.NAME;

    // Skins拡張機能の内部APIを利用
    const skinId = await Scratch.extensions
      .getExtension('lily-skins')
      .loadSkinFromURL(url, name);

    return skinId;
  }

  applySkin(args) {
    const name = args.NAME;
    const target = args.TARGET;

    const sprite = Scratch.vm.runtime.getSpriteTargetByName(target);
    if (!sprite) return;

    Scratch.extensions
      .getExtension('lily-skins')
      .setSkin(sprite, name);
  }
}

Scratch.extensions.register(new AppearanceOnlySprite());
