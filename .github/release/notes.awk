/^###? / {
    version = $2
    sub(/^\[/, "", version)
    sub(/\].*$/, "", version)
    if (version == tag) { found = 1; next }
    if (found && ($1 == "##" || version ~ /^[0-9]+\.[0-9]+\.[0-9]+$/)) exit
}
found { print }
