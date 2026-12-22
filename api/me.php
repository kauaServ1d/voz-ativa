<?php
declare(strict_types=1);
require __DIR__ . '/db.php';

// Também serve para o front detectar se há servidor PHP disponível.
$id = currentUserId();
if ($id === null) {
    jsonResponse(['user' => null]);
}
$stmt = db()->prepare('SELECT * FROM users WHERE id = ?');
$stmt->execute([$id]);
$user = $stmt->fetch();
jsonResponse(['user' => $user ? publicUser($user) : null]);
