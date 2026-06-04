# Ubuntu Server Upgrade Plan

## Status: Paused - Waiting for DNS Access

### What We've Done So Far ✅
1. **Elastic IP Attached**: 184.169.133.216 is now attached to current instance (i-0c7e43985a77beebd)
2. **Site Verified**: http://184.169.133.216 is serving the website correctly

### What's Next - DNS Update Required

**Action needed:**
Update DNS A record for `dogmanguy.com`:
- **From:** 54.183.98.65
- **To:** 184.169.133.216

**Once DNS is updated, we'll continue with:**

### Remaining Steps

1. **Wait for DNS Propagation** (5-60 minutes)
   - Monitor: `nslookup dogmanguy.com`
   - Should return: 184.169.133.216

2. **Create AMI Backup** (safety net)
   - AWS Console → EC2 → Instances
   - Select instance → Actions → Image and templates → Create image
   - Name it: `dogmanguy-ubuntu16-backup-YYYYMMDD`

3. **Launch New Ubuntu 24.04 Instance**
   - AMI: Ubuntu 24.04 LTS
   - Instance type: t2.micro (or same as current)
   - Key pair: dogmanguy-awskeypair
   - Security group: Same as current (ports 22, 80, 443)
   - **Do not assign Elastic IP yet**

4. **Setup New Server**
   ```bash
   # Update system
   sudo apt update && sudo apt upgrade -y

   # Install Apache
   sudo apt install apache2 -y

   # Install Certbot for SSL
   sudo apt install certbot python3-certbot-apache -y

   # Create web directory
   sudo mkdir -p /var/www/dogmanguy
   sudo chown -R ubuntu:ubuntu /var/www/dogmanguy
   ```

5. **Deploy Site Files**
   ```bash
   # From local deployment directory
   scp -i dogmanguy-awskeypair.pem ../site/* ubuntu@NEW_INSTANCE_IP:/var/www/dogmanguy/
   ```

6. **Configure Apache**
   - Create VirtualHost config for dogmanguy.com
   - Point DocumentRoot to /var/www/dogmanguy

7. **Move Elastic IP**
   - AWS Console → Elastic IPs → 184.169.133.216
   - Actions → Disassociate
   - Actions → Associate → Select NEW instance
   - **This is the cutover moment - site moves to new server**

8. **Setup SSL Certificate**
   ```bash
   sudo certbot --apache -d dogmanguy.com
   ```

9. **Verify Everything Works**
   - Test https://dogmanguy.com
   - Check all pages
   - Verify SSL certificate

10. **Terminate Old Instance** (only after confirming everything works)
    - AWS Console → EC2 → Instances
    - Select old instance → Instance state → Terminate

## Benefits of New Setup
- ✅ Ubuntu 24.04 LTS (supported until 2029)
- ✅ Latest security patches
- ✅ Clean Apache installation (no Bitnami complexity)
- ✅ Same IP address (184.169.133.216)
- ✅ No DNS changes needed after initial update

## Current Instance Details
- **Instance ID:** i-0c7e43985a77beebd
- **Old IP:** 54.183.98.65 (no longer active)
- **Elastic IP:** 184.169.133.216
- **Current OS:** Ubuntu 16.04.4 LTS (EOL April 2021)
- **Kernel:** 4.4.0-1128-aws

## Important Notes
- Keep the AMI backup for at least 30 days
- The old instance can be stopped (not terminated) initially as extra safety
- Elastic IP costs $0 when attached to running instance
- Total expected downtime during IP move: < 1 minute
