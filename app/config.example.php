<?php
/**
 * Copy this file to app/config.php and fill in your hosting details.
 * Or simply open /install.php in a browser and let the installer do it.
 *
 * Do not commit app/config.php to source control.
 */
return [
    // Public site address, no trailing slash. Example: https://webmirza.ir
    'app_url' => 'https://example.com',

    // PHP timezone used for stored dates. Asia/Tehran is a good default for Iran.
    'timezone' => 'Asia/Tehran',

    // Keep false on a live site. Set true only while debugging.
    'debug' => false,

    // Random 64-character secret used to sign contact-form tokens and hash IPs.
    // Generate one with: php -r "echo bin2hex(random_bytes(32));"
    'app_key' => 'replace-with-a-long-random-secret',

    'db' => [
        'host' => 'localhost',
        'port' => 3306,
        'name' => 'cpaneluser_webmirza',
        'user' => 'cpaneluser_webmirza',
        'pass' => 'your-database-password',
    ],

    // Optional: get an email nudge for each contact message.
    // Messages are always stored in the admin inbox even if mail() is unavailable.
    // 'notify_email' => 'you@example.com',
];
