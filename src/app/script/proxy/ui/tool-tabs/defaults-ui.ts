import { SelectCustom } from '../components/select-custom';
import { getIconSvg, getIconUrl } from '../../../icon/icon';
import { BB } from '../../../bb/bb';
import { LANG, LANGUAGE_STRINGS, LS_LANGUAGE_KEY } from '../../../language/language';
import { languages } from '../../../../languages/languages';
import proxyLogoImg from 'url:/src/app/img/proxy-logo.png';
import { LocalStorage } from '../../../bb/base/local-storage';
import { THEME, TTheme } from '../../../theme/theme';
import { addIsDarkListener, css, nullToUndefined } from '../../../bb/base/base';
import { showLicensesDialog } from '../modals/licenses-dialog/show-licenses-dialog';
import { c } from '../../../bb/base/c';
import { SaveReminder } from '../components/save-reminder';
import { showModal } from '../modals/base/show-modal';
import { createImage } from '../../../bb/base/ui';
import { PixelatedZoomToggle } from '../components/pixelated-zoom-toggle';
import { Input } from '../components/input';

const bitbofLogoImg = getIconUrl('bitbof-logo');
const proximaImg = getIconUrl('proxima-logo');
const uiSwapImg = getIconUrl('ui-swap-lr');
export type TDefaultsUiParams = {
    onLeftRight: () => void;
    saveReminder: SaveReminder | undefined;
    customAbout?: HTMLElement;
};

class MakeInput {
    private readonly input: Input<number>;
    private readonly label: HTMLElement;

    constructor (p: {
        label: string,
        title: string,
        min: number,
        max: number,
        default: number,
        doOnChange: (input: any) => void
    }) {
        this.input = new Input({
                title: p.title,
                type: 'number',
                min: p.min,
                max: p.max,
                init: p.default, // default brush size
                onChange: (v) => {
                    p.doOnChange(v);
                },
                css: {
                    width: 70,
                },
                name: 'font-size',
        })
        this.label = BB.el({
            content: [
                `${p.label}:`,
                BB.el({
                    content: this.input.getElement(),
                    css: {
                        marginLeft: 15,
                    }
                }),
            ],
            css: {
                marginTop: 15,
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
            },
        });
    }

    getElement() {
        return this.label;
    }

    getValue() {
        return this.input.getValue();
    }
}

export class DefaultsUi {
    private readonly rootEl: HTMLElement;
    private readonly size: HTMLElement;
    private readonly height: HTMLElement;
    private readonly width: HTMLElement;
    private readonly rawSize: any;
    private readonly rawHeight: any;
    private readonly rawWidth: any;

    // ----------------------------------- public -----------------------------------
    constructor({ onLeftRight, saveReminder, customAbout }: TDefaultsUiParams) {
        this.rootEl = BB.el({
            css: {
                margin: '10px 10px 0',
            },
        });

        this.rawSize = new MakeInput({
            label: 'Default Brush Size',
            title: 'size',
            min: 1,
            max: 200,
            default: 4,
            doOnChange(v) {
                console.log(`hello! ${v}`);
            },
        });

        this.rawWidth = new MakeInput({
            label: 'Default Canvas Width',
            title: 'width',
            min: 1,
            max: 4096,
            default: 1024,
            doOnChange(v) {
                console.log(`hello, width! ${v}`);
            },
        });

        this.rawHeight = new MakeInput({
            label: 'Default Canvas Height',
            title: 'height',
            min: 1,
            max: 4096,
            default: 1024,
            doOnChange(v) {
                console.log(`hello, height! ${v}`);
            },
        });

        this.size = this.rawSize.getElement();
        this.width = this.rawWidth.getElement();
        this.height = this.rawHeight.getElement();

        this.rootEl.append(this.size);
    }

    getElement(): HTMLElement {
        return this.rootEl;
    }

    getSize(): number {
        return this.rawSize.getValue();
    }
    getWidth(): number {
        return this.rawWidth.getValue();
    }
    getHeight(): number {
        return this.rawHeight.getValue();
    }
}
