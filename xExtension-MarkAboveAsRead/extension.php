<?php

declare(strict_types=1);

class MarkAboveAsReadExtension extends Minz_Extension {
    public function init(): void {
        Minz_View::appendScript($this->getFileUrl('script.js'));
        Minz_View::appendStyle($this->getFileUrl('style.css'));
    }
}
