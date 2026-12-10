---
draft: "false"
publish: "true"
---
# Context
I went on Vacation and beforehand made sure my laptop was ready to remotely access my infrastructure, so then I could Update, patch, and manage while away. 

Everything was prepared and working **Locally**, so I went on vacation. 

While there my laptop internet wasn't working correctly, and I Instinctively turned off Tailscale to test without it. 
 
 Which it mostly worked, so I knew something was up with my Tailscale, either the client or the server.  
 
 So we started to troubleshoot.
 
# Troubleshooting

With AI Assistance. 

We ran through some commands like `dig`, `ping`, and `nslookup`.

Which most of those commands was pointing at public IPs to see if my DNS could reach the internet, those did respond some what, so it wasn't my internet per se.

We then tried `Tailscale netcheck` and `Tailscale ping some-home-node`
Which timed out, so at this point it highly pointed towards the DNS path. 

 So at this point I kinda knew what was wrong, because I know my setup for this specifically pretty well, so I assumed that the IP used was LAN only in my Headscale configuration. 

So I SSHed into HeadscaleLXC, did a little of`nano path-to-config`and changed it to quad9 IPs, called it a day. 

Next morning, I had no  access to anything on my net.

Now I knew right away why, my firewall didn't allow Quad9, at the time of change I wasn't thinking.  

Now at this point the AI was going in cycles a little bit, but that might of been me not understanding how Tailscale client works.

We went and tried Tailscale status, which showed it normal, but nothing was working so I assume my VM's themself didn't have DNS anymore sense I assumed the firewall blocked them.

Luckily the AI reminded me that I had Headplane and was able to update the DNS configuration again. 

Unfortunately I figured out quickly that with no DNS… No VM could get the new IPs,
so I didn't know what to-do.

And At this point I gave up on AI and started messing around myself.

Sadly can't recall this part fully.

  At some point I noticed I had access on my phone still, my phone had Tailscale  and it was cached, I now know my laptop probably cached something but was still updated with some as well.
  
  Now with my phone I was able to restart HeadscaleLXC using Patchmon which updated Tailscale and I was able to then have access to that again for some reason. 
 
 I then proceeded to do the same with PatchmonVM, which cleared my phone cache and, I was  locked out.
 
 I attempted to SSH from phone, but again didn't think of my firewall. The Firewall only allows certain IPs to SSH from my tailnet. 
 
Now at this point I truely lost access, and I wasn't able to get it fixed, so I had to wait until I got home to fix it, sadly this one I wasn't able to win. lol

I accepted defeat. 
# Mistakes

1. I Used a LAN IP for my Tailscale DNS, without properly and securely making it access publicly. so it ended up being LAN only. 

2. Tried to fix DNS outside of my Network.

3. Swapped DNS to Quad9 without thinking. My firewall doesn't allow Quad9 IPs. 

4. Updated PatchmonVM which update Tailscale, which made me truely lose access this was a pretty big mistake. 
   
5. Don't let the fix depend on the thing that's failing
# Lessons

1. Properly test DNS outside of network if it supposed to be used outside. 

2. Don't change DNS while remotely accessing stuff. 

3. Think more thoroughly before doing a change. 

4. In the future, I will hopefully not need to, but if my DNS breaks, I will have a backdoor and will just do **`tailscale set --accept-dns=false`**
# My Solution

The solution I believe will fix this, was properly set up a DNS server, either PI hole or ADGauard, and make a secure back door other than just Tailscale.

# Temp

found out quickly once I got there that my headscales DNS was local only, and updated it remotely oh boy that was a bad idea, 
because I ended up forgeting that my proxmox firewall would block the Quad9 DNS server I choose to use. So next morning once
my server synced with the netmap, I got locked out, I tried fixing it, which I was able to update headscale again with 
Headplane, but I quickly figured out none of my servers would pick up on that fix because they didn't have DNS to call it
eventually found that my phone still was cached, was able to get into my Patchmon instance and it seemed tailscale client
had an update so I was able to get a headscale system back up so I could ssh into that one, 
and then I could of then went one by one and "patched" the others but I stupided patched patchmon and then that 
fixed the cached info and I lost communication to everything at that point, I then tried to SSH into them with my phone
but again forgot my firewall was setup to only allow specific headscale IPs lol. so at this point I accept defeat. 

When I get home I will fix the DNS, and then configure a proper DNS server, probably using ADGaurd home. 
which this DNS server will be reachable when I need it outside of my network lol. 