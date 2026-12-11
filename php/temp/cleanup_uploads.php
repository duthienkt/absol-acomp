<?php

if (PHP_SAPI !== 'cli') {
    http_response_code(403);
    exit;
}

$uploadDir = dirname(__DIR__) . '/html/temp';
if (is_link($uploadDir)) {
    fwrite(STDERR, "Refusing to clean a symbolic link: $uploadDir\n");
    exit(1);
}
if (!is_dir($uploadDir)) {
    exit;
}

$cutoff = time() - 3600;
$failed = false;
foreach (new DirectoryIterator($uploadDir) as $entry) {
    if (!preg_match('/^T\d+_.+\.(docx?|xlsx?|pptx?)$/isD', $entry->getFilename())
        || $entry->isLink() || !$entry->isFile() || $entry->getMTime() >= $cutoff) {
        continue;
    }

    if (!unlink($entry->getPathname())) {
        $failed = true;
    } else {
        fwrite(STDOUT, $entry->getFilename() . PHP_EOL);
    }
}

exit($failed ? 1 : 0);