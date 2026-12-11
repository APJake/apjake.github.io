---
title: "Ubuntu VPS၊ SSH နဲ့ Firewall"
---

VPS တစ်လုံး provision လုပ်တဲ့အခါ အသုံးပြုသူတွေ ရှိတဲ့ region နဲ့ နီးတဲ့ region၊ `Ubuntu 24.04 LTS` image၊ တည်ငြိမ်တဲ့ public IP နဲ့ SSH public key ကို ရွေးပါ။ **LTS (Long Term Support)** က ရေရှည် update ပေးတဲ့ release ဖြစ်တယ်။ Provider console ကနေ စက်ထဲ ပြန်ဝင်လို့ရမယ့်နည်းကိုလည်း သိထားပါ။

## SSH နဲ့ ပထမဆုံးဝင်မယ်

ကိုယ့် computer မှာ ထုတ်ထားတဲ့ SSH key မရှိသေးရင် `ssh-keygen -t ed25519` နဲ့ ဖန်တီးပါ။ Key အဟောင်း ရှိရင် overwrite မလုပ်ဘဲ ရှိပြီးသား public key ကို သုံးနိုင်တယ်။ `~/.ssh/id_ed25519.pub` ကို provider ဆီထည့်ပါ။ **Private key** ဖြစ်တဲ့ `.pub` မပါတဲ့ file ကို ကိုယ့်စက်မှာ passphrase နဲ့ ထိန်းထားပါ။ Public key က server ကို ဝင်ခွင့်ပြုဖို့ အသုံးပြုပြီး private key က ကိုယ်ပိုင် key ရှိကြောင်း သက်သေပြဖို့ သုံးပါတယ်။

```bash
# ကိုယ့် computer မှာ
ssh ubuntu@203.0.113.10
```

`ubuntu` ကို provider ပေးတဲ့ non-root username နဲ့ အစားထိုးပါ။ ပထမဆုံး login မှာ ပြတဲ့ host fingerprint ကို provider console သို့မဟုတ် ယုံကြည်ရတဲ့လမ်းကြောင်းကနေ တိုက်စစ်ပါ။ လက်ရှိ SSH session ကို ဖွင့်ထားပြီး လိုအပ်ရင် ဒုတိယ session နဲ့ login စမ်းပါ။

## Update နဲ့ inbound ports

```bash
# VPS ပေါ်မှာ
sudo apt update
sudo apt upgrade
sudo apt install ufw curl dnsutils
```

**Firewall** က စက်ထဲဝင်မယ့် network traffic ကို စည်းမျဉ်းနဲ့ စစ်ပေးတယ်။ Provider firewall နဲ့ VPS ပေါ်က `ufw` နှစ်ခုလုံး သုံးရင် traffic ကို နှစ်ခုလုံးက ခွင့်ပြုဖို့ လိုပါတယ်။

| TCP port | ဘာအတွက်လဲ | ဘယ်သူ ဝင်ရမလဲ |
| --- | --- | --- |
| `22` | SSH | ကိုယ့် admin IP သို့မဟုတ် VPN |
| `80` | HTTP၊ HTTPS redirect နဲ့ certificate validation | Public |
| `443` | HTTPS | Public |
| `8000`, `5432` | Demo API၊ PostgreSQL | လိုအပ်တဲ့ loopback သို့မဟုတ် private network |

```bash
# ADMIN_IP ကို ကိုယ့် public IP နဲ့ အစားထိုးပါ။ SSH port ပြောင်းထားရင် 22 ကိုပါ အစားထိုးပါ။
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow from ADMIN_IP to any port 22 proto tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
sudo ufw status verbose
```

Provider firewall မှာလည်း port ဇယားအတိုင်း သတ်မှတ်ပါ။ `ufw` enable လုပ်ပြီးရင် ရှိပြီးသား session ကို မပိတ်ခင် terminal အသစ်ကနေ SSH ပြန်ဝင်စမ်းပါ။ Admin IP ပြောင်းသွားရင် provider console ကနေ rule ကို ပြင်နိုင်ပါတယ်။

[Ubuntu OpenSSH](https://ubuntu.com/server/docs/service-openssh/) · [Ubuntu Firewall](https://ubuntu.com/server/docs/firewalls/) · [Ubuntu Software Updates](https://ubuntu.com/server/docs/tutorial/managing-software/)
